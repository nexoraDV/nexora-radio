'use strict';
/* webOS 26 cuts off endless streams in the browser after about 32 KB. This service fetches the stream with Node;
   the app reads it in short pieces. No network port is opened: everything goes over the TV's internal bus. */
var Service = require('webos-service'), http = require('http'), https = require('https'), URLm = require('url'), zlib = require('zlib');
var service = new Service('com.nexora.radio.service');
var NAAM = 'NexoraRadio/3.10.3 ( https://github.com/nexoraDV/nexora-radio )'; /* MusicBrainz wants an app name with contact details */
var MAX = 3 * 1024 * 1024, nu = null, actief = null;

function sluit(s) { if (!s) return; s.weg = true; clearTimeout(s.stilT); if (s.req) s.req.destroy(); s.buf = []; s.n = 0; }
function klaar(s, w) { if (s.weg || s.einde) return; s.einde = true; s.fout = w; clearTimeout(s.stilT); if (s.req) s.req.destroy(); }
function bewaar(s, b) { if (!b.length) return; s.buf.push(b); s.n += b.length; s.erin += b.length; while (s.n > MAX) { var w = s.buf.shift().length; s.n -= w; s.eruit += w; } }
function tekst(b) { var t = b.toString('utf8'); return t.indexOf('�') < 0 ? t : b.toString('binary'); }
function haal(s, url, hop) {
  if (s.weg) return; if (hop > 7) return klaar(s, 'too many redirects');
  var u; try { u = URLm.parse(url); } catch (e) { return klaar(s, 'address'); }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return klaar(s, 'address');
  var req = s.req = (u.protocol === 'https:' ? https : http).get({ protocol: u.protocol, hostname: u.hostname, port: u.port, path: u.path || '/', auth: u.auth, agent: false,
    headers: { 'User-Agent': 'NexoraRadio/3.10.3 (webOS)', 'Accept': '*/*', 'Icy-MetaData': '1', 'Connection': 'close' } }, function (res) {
    if (s.weg || s.req !== req) { req.destroy(); return; }
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) { s.req = null; req.destroy(); return haal(s, URLm.resolve(url, res.headers.location), hop + 1); }
    if (res.statusCode !== 200) return klaar(s, 'http ' + res.statusCode);
    var ct = String(res.headers['content-type'] || '').toLowerCase();
    if (/mpegurl|scpls|x-pls/.test(ct)) { /* playlist: follow the first address */
      var t = ''; res.on('data', function (d) { t += d; if (t.length > 65536) req.destroy(); });
      res.on('end', function () { var m = /^(?:File\d+=)?(https?:\/\/\S+)/im.exec(t); if (/#EXT-X-/.test(t) || !m) return klaar(s, 'type hls'); s.req = null; haal(s, m[1], hop + 1); }); return;
    }
    s.type = ct || 'unknown'; s.adres = url;
    var mi = parseInt(res.headers['icy-metaint'], 10) || 0, tot = mi, meta = null, nodig = 0;
    function stil() { clearTimeout(s.stilT); s.stilT = setTimeout(function () { klaar(s, 'silent'); }, 12000); }
    stil();
    res.on('data', function (b) {
      if (s.weg) return; stil(); s.totaal += b.length; if (!mi) return bewaar(s, b);
      var i = 0;
      while (i < b.length) {
        if (tot > 0) { var k = Math.min(tot, b.length - i); bewaar(s, b.slice(i, i + k)); i += k; tot -= k; }
        else if (!meta) { nodig = b[i++] * 16; if (nodig) meta = []; else tot = mi; }
        else { var j = Math.min(nodig, b.length - i); meta.push(b.slice(i, i + j)); i += j; nodig -= j;
          if (!nodig) { var mt = tekst(Buffer.concat(meta)).replace(/\0+$/, ''), m = /StreamTitle='([\s\S]*?)';/.exec(mt), p = /StreamUrl='([^']*)'/i.exec(mt); if (m) s.titels.push({ p: s.erin, t: m[1].trim().slice(0, 900), b: p ? p[1].slice(0, 900) : '' }); /* p: the place in the sound where this title starts */ meta = null; tot = mi; } }
      }
    });
    res.on('end', function () { klaar(s, 'ended'); }); res.on('aborted', function () { klaar(s, 'lost'); }); res.on('error', function () { klaar(s, 'lost'); });
  });
  req.setTimeout(15000, function () { if (s.req === req) klaar(s, 'timeout'); });
  req.on('error', function (e) {
    if (s.req !== req) return; var c = String(e.code || e.message);
    if (/CERT|certificate|SELF_SIGNED|ISSUER|SSL|EPROTO/i.test(c) && u.protocol === 'https:' && !s.type) { s.req = null; return haal(s, url.replace(/^https/i, 'http'), hop + 1); } /* old TV without current certificates */
    klaar(s, c);
  });
}
function wakker(aan) {
  try { if (aan && !actief) service.activityManager.create('nexora', function (a) { actief = a; }); else if (!aan && actief) { service.activityManager.complete(actief, function () {}); actief = null; } } catch (e) {}
}
service.register('open', function (m) {
  sluit(nu); nu = { sid: m.payload.sid, buf: [], n: 0, erin: 0, eruit: 0, titels: [], totaal: 0, type: '', titel: '', einde: false, fout: '' }; wakker(true);
  haal(nu, String(m.payload.url || ''), 0); m.respond({ returnValue: true, node: process.version });
});
service.register('lees', function (m) {
  var s = nu; if (!s || s.sid !== m.payload.sid) return m.respond({ returnValue: false, errorText: 'no session' });
  var d = [], n = 0; while (s.buf.length && n < 49152) { var b = s.buf.shift(); d.push(b); n += b.length; s.n -= b.length; }
  var voor = 0; s.eruit += n; while (s.titels.length && s.titels[0].p <= s.eruit) { var t = s.titels.shift(); s.titel = t.t; s.beeld = t.b; voor = Math.max(0, t.p - s.eruit + n); }
  m.respond({ returnValue: true, type: s.type, adres: s.adres || '', titel: s.titel, beeld: s.beeld || '', voor: voor, data: n ? Buffer.concat(d).toString('base64') : '', einde: s.einde && !s.buf.length, fout: s.fout });
});
service.register('tekst', function (m) {
  var af = false; function uit(o) { if (!af) { af = true; m.respond(o); } }
  (function vraag(url, hop) {
    var u = URLm.parse(String(url || '')); if (hop > 4 || u.protocol !== 'http:' && u.protocol !== 'https:') return uit({ returnValue: false, errorText: 'address' });
    var n = 0, d = [], q = (u.protocol === 'https:' ? https : http).get({ protocol: u.protocol, hostname: u.hostname, port: u.port, path: u.path || '/', agent: false, headers: { 'User-Agent': u.hostname === 'musicbrainz.org' ? NAAM : 'Mozilla/5.0 NexoraRadio/3.10.3', 'Accept-Encoding': 'gzip', 'Connection': 'close' } }, function (res) {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) { q.destroy(); return vraag(URLm.resolve(url, res.headers.location), hop + 1); }
      if (res.statusCode !== 200 || /audio|video/.test(res.headers['content-type'] || '')) { q.destroy(); return uit({ returnValue: false, errorText: 'http ' + res.statusCode }); }
      res.on('data', function (b) { d.push(b); n += b.length; if (n > 3000000) { q.destroy(); uit({ returnValue: false, errorText: 'too large' }); } });
      res.on('end', function () {
        var b = Buffer.concat(d); if (!/gzip/i.test(res.headers['content-encoding'] || '')) return uit({ returnValue: true, tekst: b.toString('utf8') });
        zlib.gunzip(b, function (e, x) { uit(e ? { returnValue: false, errorText: 'gzip' } : { returnValue: true, tekst: x.toString('utf8') }); });
      });
    });
    q.setTimeout(Math.min(Number(m.payload.ms) || 6000, 20000), function () { q.destroy(); uit({ returnValue: false, errorText: 'timeout' }); }); q.on('error', function (e) { uit({ returnValue: false, errorText: String(e.code || 'error') }); });
  })(m.payload.url, 0);
});
service.register('sluit', function (m) { sluit(nu); nu = null; wakker(false); m.respond({ returnValue: true }); setTimeout(function () { process.exit(0); }, 300); });
service.register('stop', function (m) { if (nu && (!m.payload.sid || nu.sid === m.payload.sid)) { sluit(nu); nu = null; wakker(false); } m.respond({ returnValue: true }); });
/* stops by itself when the app no longer reads (for example because it was closed) */
setInterval(function () { if (nu && nu.n > 1024 * 1024) { sluit(nu); nu = null; wakker(false); } }, 5000).unref();
