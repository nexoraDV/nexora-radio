'use strict';
/* Nexora Radio. Stations: radio-browser.info (open, free database). */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function load(k, d) { try { return JSON.parse(localStorage.getItem('nr.' + k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem('nr.' + k, JSON.stringify(v)); } catch (e) {} }
  /* Texts: the Dutch sentence is the key. English is the default language. */
  var TAALNAAM = { en: 'English', nl: 'Nederlands', de: 'Deutsch', fr: 'Français', es: 'Español', it: 'Italiano', pt: 'Português', pl: 'Polski', tr: 'Türkçe', sv: 'Svenska', el: 'Ελληνικά', ru: 'Русский' };
  /* the language of the TV, unless another one was chosen in Settings */
  var tvLoc = load('tvLoc', '') || navigator.language || ''; function tvTaal() { var t = tvLoc.slice(0, 2).toLowerCase(); return TAALNAAM[t] ? t : 'en'; }
  if (!load('taalKeus', 0)) { if (load('taal', '') === tvTaal()) try { localStorage.removeItem('nr.taal'); } catch (e) {} save('taalKeus', 1); } /* older versions saved the TV language as if it was chosen */
  var taal = load('taal', ''); if (!TAALNAAM[taal]) taal = tvTaal(); document.documentElement.lang = taal;
  var EN = {
    "Home": "Home",
    "Landen": "Countries",
    "Favorieten": "Favorites",
    "Zoeken": "Search",
    "Instellingen": "Settings",
    "Naamloze zender": "Unnamed station",
    "Alles": "All",
    "Klassiek": "Classical",
    "Nieuws": "News",
    "Jaren 80": "80s",
    "Jaren 90": "90s",
    "Populair in {x}": "Popular in {x}",
    "Wereldwijd populair": "Popular worldwide",
    "Nu aan het luisteren": "Now listening",
    "Verder luisteren": "Continue listening",
    "Meest beluisterd in {x}": "Most played in {x}",
    "Luisteren": "Listen",
    "In favorieten": "In favorites",
    "Favoriet": "Favorite",
    "Laatst geluisterd": "Recently played",
    "De zenders zijn niet bereikbaar. Controleer het internet van je tv en open Home opnieuw.": "The stations can't be reached. Check your TV's internet connection and open Home again.",
    "Zenders laden…": "Loading stations…",
    "Zelfde als tv": "Same as TV",
    "na {x} min": "after {x} min",
    "Scherm uit tijdens het luisteren": "Turn the screen off while listening",
    "Nu ook via Homebrew Channel": "Now in Homebrew Channel too",
    "Voeg Nexora Radio daar toe als bron. Je kunt de app dan ook in Homebrew Channel installeren en bijwerken.": "Add Nexora Radio there as a repository. You can then install and update the app in Homebrew Channel too.",
    "Homebrew Channel opent met het adres al ingevuld. Kies daar Add repository.": "Homebrew Channel opens with the address filled in. Choose Add repository there.",
    "Je vindt dit later terug bij Instellingen.": "You can find this again in Settings.",
    "Toevoegen": "Add",
    "Toevoegen aan Homebrew Channel": "Add to Homebrew Channel",
    "Homebrew Channel ging niet open. Vul dit adres daar zelf in bij de instellingen:": "Homebrew Channel didn't open. Enter this address in its settings yourself:",
    "Echt zwart, rustig voor je scherm": "True black, easy on your screen",
    "Kerstversiering": "Christmas decorations",
    "Landen laden…": "Loading countries…",
    "{x} zender": "{x} station",
    "{x} zenders": "{x} stations",
    "De landen zijn niet bereikbaar. Controleer het internet van je tv en probeer het opnieuw.": "The countries can't be reached. Check your TV's internet connection and try again.",
    "Laden is mislukt. Probeer het opnieuw.": "Loading failed. Please try again.",
    "Populair": "Popular",
    "A tot Z": "A to Z",
    "Geen zenders in dit genre. Kies een ander genre.": "No stations in this genre. Choose another one.",
    "Nog geen favorieten. Houd OK ingedrukt op een zender om hem hier te bewaren.": "No favorites yet. Hold OK on a station to keep it here.",
    "Nog geen favorieten.": "No favorites yet.",
    "Zoek een zender in alle landen": "Search stations in every country",
    "Niets gevonden. Probeer een deel van de naam.": "Nothing found. Try part of the name.",
    "Slaaptimer": "Sleep timer",
    "Gestopt": "Stopped",
    "Buffer vullen…": "Buffering…",
    "Live": "Live",
    "Nu niet bereikbaar": "Unavailable right now",
    "{x} is nu niet bereikbaar": "{x} is unavailable right now",
    "Kies eerst een zender": "Choose a station first",
    "{x} verwijderd uit favorieten": "{x} removed from favorites",
    "{x} staat in je favorieten": "{x} added to favorites",
    "Radio stopt over {x} minuten": "Radio stops in {x} minutes",
    "Slaaptimer uit": "Sleep timer off",
    "Nu te horen": "Now playing",
    "Kies je land": "Choose your country",
    "Home toont dan de populairste zenders uit dat land. Je kunt dit later wijzigen bij Instellingen.": "Home will show the most popular stations from that country. You can change this later in Settings.",
    "Land voor Home": "Home country",
    "Taal": "Language",
    "Stijl": "Style",
    "Kies een stijl": "Choose a style",
    "Je kunt dit altijd wijzigen bij Instellingen.": "You can change this anytime in Settings.",
    "Glas": "Glass",
    "Bioscoop": "Cinema",
    "Muziekspeler": "Player",
    "Grote hoes, zachte kleuren": "Big cover, soft colors",
    "Donker, met beeld over het hele scherm": "Dark, with full-screen artwork",
    "Menu links, speelbalk onderin": "Menu on the left, player bar below",
    "Goedemorgen": "Good morning",
    "Goedemiddag": "Good afternoon",
    "Goedenavond": "Good evening",
    "Stop": "Stop",
    "Nummers": "Songs",
    "Net gedraaid": "Just played",
    "Bewaard": "Saved",
    "Nummer bewaard": "Song saved",
    "Nummer verwijderd": "Song removed",
    "Van dit nummer is geen titel bekend": "No title known for this song",
    "Nog niets gedraaid. Zet een zender aan; nummers verschijnen hier vanzelf.": "Nothing played yet. Turn on a station and songs will show up here.",
    "Nog geen bewaarde nummers. Houd OK ingedrukt op een nummer om het te bewaren.": "No saved songs yet. Hold OK on a song to keep it.",
    "Nummer bewaren": "Save song",
    "Niet meer bewaren": "Remove from saved",
    "Zender afspelen": "Play station",
    "Gehoord op {x}": "Heard on {x}",
    "Lijst met gedraaide nummers wissen": "Clear song history",
    "{x} nummers": "{x} songs",
    "De lijst is gewist. Bewaarde nummers blijven staan.": "History cleared. Saved songs are kept.",
    "Update beschikbaar": "Update available",
    "Nu bijwerken": "Update now",
    "Later": "Later",
    "Sluiten": "Close",
    "Opnieuw proberen": "Try again",
    "Updates": "Updates",
    "Zoeken naar updates": "Check for updates",
    "Je hebt de nieuwste versie": "You have the latest version",
    "Zoeken naar updates is niet gelukt": "Couldn't check for updates",
    "Versie {x} is klaar om te installeren": "Version {x} is ready to install",
    "Je hebt nu versie {x}.": "You have version {x}.",
    "Downloaden": "Downloading",
    "Installeren": "Installing",
    "De app sluit zichzelf zo. Open hem daarna opnieuw.": "The app will close itself in a moment. Open it again afterwards.",
    "Klaar. Sluit de app en open hem opnieuw.": "Done. Close the app and open it again.",
    "Bijwerken vanaf de tv is niet gelukt": "Updating from the TV didn't work",
    "Automatisch bijwerken werkt alleen op tv's met Homebrew Channel. Download de nieuwe versie op:": "Automatic updates only work on TVs with Homebrew Channel. Download the new version at:",
    "Bijgewerkt naar versie {x}": "Updated to version {x}",
    "Technische gegevens op het speelscherm": "Technical details on the player screen",
    "Aan": "On",
    "Uit": "Off",
    "Zenders: radio-browser.info": "Stations: radio-browser.info",
    "Versie {x}": "Version {x}",
    "Albumhoezen tonen": "Show album covers",
    "Albumhoezen: de zender zelf of Cover Art Archive": "Album covers: the station itself or Cover Art Archive",
    "Scan met je telefoon om dit nummer te zoeken in {x}.": "Scan with your phone to find this song in {x}.",
    "QR-code bij nummers opent": "Song QR code opens",
    "Volgorde wijzigen": "Change order",
    "Eigen zender toevoegen": "Add your own station",
    "Klaar": "Done",
    "Druk op OK bij een zender, verplaats hem met de pijltjes en druk weer op OK.": "Press OK on a station, move it with the arrows, then press OK again.",
    "Eigen zender": "Own station",
    "Eigen zender wijzigen": "Edit your station",
    "Vul het streamadres in. Dat vind je vaak op de website van de zender.": "Enter the stream address. You can often find it on the station's website.",
    "Streamadres, bijvoorbeeld https://voorbeeld.nl/radio.mp3": "Stream address, for example https://example.com/radio.mp3",
    "Naam van de zender": "Station name",
    "Bewaren en afspelen": "Save and play",
    "Dit adres klopt niet. Controleer of je het helemaal hebt overgenomen.": "This address isn't valid. Check that you copied all of it.",
    "Wijzigen": "Edit",
    "Verwijderen": "Remove",
    "Vinyl": "Vinyl",
    "Draaiende plaat, warme kleuren": "Spinning record, warm colors",
    "Licht": "Light",
    "Lichte kaarten, rustig overdag": "Bright cards, calm by day",
    "Galerij": "Gallery",
    "Blader door grote hoezen": "Browse large covers",
    "Tuner": "Tuner",
    "Klassieke afstemschaal met naald": "Classic tuning dial with a needle",
    "Titel later tonen: {x} s": "Show titles later: {x} s",
    "Titels bij alle zenders later tonen": "Show titles later on all stations",
    "Geldt vanaf het volgende nummer op deze zender": "Applies from the next song on this station"
  };
  function _(k, x) { var t = taal === 'nl' ? k : (window.TALEN || {})[taal] && TALEN[taal][k] || EN[k] || k; return x == null ? t : t.replace('{x}', function () { return x; }); }
  var favs = load('favs', []), recent = load('recent', []);

  /* ---------- API with automatic server switching ---------- */
  var servers = load('servers', []);
  ['de1', 'de2', 'fi1', 'all'].forEach(function (s) {
    s += '.api.radio-browser.info'; if (servers.indexOf(s) < 0) servers.push(s);
  });
  function getJSON(url, signal) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 12000);
    if (signal) signal.addEventListener('abort', function () { c.abort(); });
    return fetch(url, { signal: c.signal }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.json();
    }).finally(function () { clearTimeout(t); });
  }
  var plat = false;
  /* Some providers (reported in Russia) let only the first 16 KB of a connection to a foreign server through and then go silent.
     If an answer stays away, the same question is asked again in small pieces, each over its own connection. The TV remembers that for a week. */
  var klein = load('klein', 0);
  function api(path, signal) {
    if (klein > Date.now()) return deel(path, signal).catch(function (e) { if (signal && signal.aborted) throw e; klein = 0; save('klein', 0); return api(path, signal); });
    return new Promise(function (ok, no) {
      var af = false, bezig = false, mis = null, t = setTimeout(function () {
        bezig = true; deel(path, signal).then(function (x) { bezig = false; if (af) return; af = true; klein = Date.now() + 7 * 86400000; save('klein', klein); ok(x); }, function (e) { bezig = false; if (mis && !af) { af = true; no(mis); } });
      }, 4000);
      groot(path, signal).then(function (x) { clearTimeout(t); if (!af) { af = true; ok(x); } }, function (e) { clearTimeout(t); mis = e; if (!bezig && !af) { af = true; no(e); } });
    });
  }
  function stuk(path, signal, max) {
    var k = 0, l = servers.slice(0, max || 4);
    return (function keer() {
      var url = 'https://' + l[k] + '/json/' + path;
      return new Promise(function (ok, no) {
        if (signal && signal.aborted) return no(new Error('stop'));
        if (!window.PalmServiceBridge || dienstMis >= 3) return getJSON(url, signal).then(ok, no);
        dienst('tekst', { url: url, ms: 4000 }, function (x) { try { ok(JSON.parse(x.tekst)); } catch (e) { no(e); } }, function (w) { no(new Error(w)); }, 9000);
      }).catch(function (e) { if (signal && signal.aborted || ++k >= l.length) throw e; return keer(); });
    })();
  }
  function deel(path, signal) {
    var m = /([?&]limit=)(\d+)/.exec(path), o = /&offset=(\d+)/.exec(path), van = o ? +o[1] : 0, tot = m ? +m[2] : 0, rest = path.replace(/&offset=\d+/, '');
    if (!m) return stuk(path, signal);
    function met(maat) {
      var uit = [], i = 0, n = Math.ceil(tot / maat), leeg = false;
      function baan() { if (i >= n || leeg) return Promise.resolve(); var j = i++; return stuk(rest.replace(m[0], m[1] + Math.min(maat, tot - j * maat)) + '&offset=' + (van + j * maat), signal, maat > 6 ? 1 : 4).then(function (x) { uit[j] = x; if (x.length < maat) leeg = true; return baan(); }); }
      return Promise.all([baan(), baan(), baan()]).then(function () { return [].concat.apply([], uit.filter(Boolean)); });
    }
    return met(deel.maat).catch(function (e) { if (deel.maat < 10 || signal && signal.aborted) throw e; deel.maat = 6; save('kleinMaat', 6); return met(6); });
  }
  deel.maat = load('kleinMaat', 20);
  function groot(path, signal) {
    var n = 0, rond = false;
    function attempt() {
      var host = servers[0];
      return getJSON((plat ? 'http://' : 'https://') + host + '/json/' + path, signal).catch(function (e) {
        if (signal && signal.aborted) throw e;
        if (servers[0] === host) servers.push(servers.shift());
        if (++n >= servers.length) { if (rond) { plat = false; throw e; } rond = true; plat = !plat; n = 0; }
        return attempt();
      });
    }
    return attempt();
  }
  function refreshServers() {
    api('servers').then(function (l) {
      var names = l.map(function (x) { return x.name; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
      if (names.length) { names.sort(function () { return Math.random() - .5; }); save('servers', names); }
    }).catch(function () {});
  }

  /* ---------- helpers ---------- */
  function hue(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h % 360; }
  function el(cls, txt) { var d = document.createElement('div'); d.className = cls; if (txt != null) d.textContent = txt; return d; }
  function nl(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, taal === 'en' ? ',' : /fr|pl|sv/.test(taal) ? '\u00a0' : '.'); }
  function zenders(n) { return _(n === 1 ? '{x} zender' : '{x} zenders', nl(n)); }
  function cname(code, fb) { var l = (window.LANDNAMEN || {})[taal]; return l && l[code] || fb || code; }
  /* Logos: 1) remembered address 2) Radio Browser 3) icon of the station's website
     4) another listing of the same station. The letters stay only when all of these fail. */
  var logoOk = load('logos', {}), logoNo = {}, logoT;
  var GEEN = /(^|\.)(facebook|instagram|twitter|x|youtube|tiktok|tunein|radio-browser|zeno|google|wixsite|wordpress|blogspot|t|linktr|streema|mytuner-radio|onlineradiobox|radio|icecast|shoutcast|caster|radioking|airtime|github|soundcloud|mixcloud|whatsapp|telegram)\.(com|net|org|fm|me|ee|info|pro|be|de|nl|io)$/i;
  function host(u) { try { var h = new URL(u).hostname; return /\./.test(h) && !/^[\d.]+$/.test(h) && !GEEN.test(h) ? h : ''; } catch (e) { return ''; } }
  function sources(s) {
    var l = [], f = s.favicon || '', h = host(s.hp);
    if (logoOk[s.id]) l.push(logoOk[s.id]);
    if (/^https?:/.test(f)) { l.push(f); l.push(/^http:/.test(f) ? f.replace('http:', 'https:') : f.replace('https:', 'http:')); }
    if (h) l.push('https://' + h + '/apple-touch-icon.png', 'https://www.google.com/s2/favicons?sz=256&domain=' + h, 'https://icons.duckduckgo.com/ip3/' + h + '.ico');
    return l.filter(function (x, i) { return l.indexOf(x) === i; });
  }
  var imgQ = [], imgBusy = 0, rustig = false;
  function tryImg(url, min) { return new Promise(function (ok, no) { imgQ.push([url, min, ok, no]); imgPump(); }); }
  function imgPump() {
    while (!rustig && imgBusy < 3 && imgQ.length) (function (j) { imgBusy++; tryImgNow(j[0], j[1]).then(j[2], j[3]).finally(function () { imgBusy--; imgPump(); }); })(imgQ.shift());
  }
  function tryImgNow(url, min, ms) {
    return new Promise(function (ok, no) {
      var im = new Image(), t = setTimeout(function () { im.src = ''; no(); }, ms || 8000);
      im.onload = function () { clearTimeout(t); if (im.naturalWidth >= min || /\.svg/i.test(url)) ok(im); else no(); };
      im.onerror = function () { clearTimeout(t); no(); };
      im.referrerPolicy = 'no-referrer'; im.src = url;
    });
  }
  /* covers in the size the screen can really show: on a 4K TV the browser draws 2 dots per pixel */
  function schaal() { return Math.max(1, Math.min(2, window.devicePixelRatio || 1)); }
  function hoesImg(u, px) { var n = Math.round(px * schaal() / 100) * 100, g = u.replace(/(coverartarchive\.org\/.*\/front)-\d+$/, '$1-' + (n > 700 ? 1200 : n > 250 ? 500 : 250)); var ms = /coverartarchive/.test(u) ? 25000 : 8000; return tryImgNow(g, 90, ms).catch(function () { if (g === u) throw 0; return tryImgNow(u, 90, ms); }); }
  function firstImg(l, min) { return l.reduce(function (p, u) { return p.catch(function () { return tryImg(u, min); }); }, Promise.reject()); }
  function norm(n) { return n.toLowerCase().normalize('NFD').replace(/\(.*?\)|\[.*?\]|\b(\d+\s*k(bps|bit)?|mp3|aac\+?|hd|hq|live|radio|fm)\b|[^\p{L}\p{N}]/gu, ''); }
  var twinQ = [], twinBusy = 0;
  function twins(s) { return new Promise(function (ok, no) { twinQ.push([s, ok, no]); if (twinQ.length > 60) twinQ.shift()[2](); pump(); }); }
  function pump() {
    if (rustig || twinBusy > 0 || !twinQ.length) return; twinBusy++; var j = twinQ.pop(), s = j[0], n = norm(s.name);
    var word = s.name.replace(/\(.*?\)|\[.*?\]/g, '').split(/\s[-|]\s/)[0].trim();
    (n.length < 2 ? Promise.resolve([]) : api('stations/search?hidebroken=true&limit=30&order=clickcount&reverse=true&countrycode=' + s.cc + '&name=' + encodeURIComponent(word)))
      .then(function (l) {
        var u = []; l.filter(function (x) { return x.stationuuid !== s.id && norm(x.name || '') === n; }).slice(0, 4).forEach(function (x) { u = u.concat(sources({ id: x.stationuuid, favicon: x.favicon, hp: x.homepage })); });
        j[1](u.slice(0, 8));
      }, j[2]).finally(function () { twinBusy--; pump(); });
  }
  var logoJobs = {};
  function findLogo(s) {
    if (logoNo[s.id]) return Promise.reject();
    if (logoJobs[s.id]) return logoJobs[s.id];
    var own = sources(s);
    var p = (logoOk[s.id] ? tryImgNow(logoOk[s.id], 17) : Promise.reject()).catch(function () { return firstImg(own, 48); }).catch(function () { return twins(s).then(function (l) { return firstImg(l, 48); }); })
      .catch(function () { return firstImg(own, 17); })
      .then(function (im) { if (logoOk[s.id] !== im.src) { logoOk[s.id] = im.src; clearTimeout(logoT); logoT = setTimeout(function () { var k = Object.keys(logoOk); k.slice(0, Math.max(0, k.length - 3000)).forEach(function (x) { delete logoOk[x]; }); save('logos', logoOk); }, 1500); } return im; },
        function () { logoNo[s.id] = 1; throw 0; });
    logoJobs[s.id] = p; p.catch(function () {}).finally(function () { delete logoJobs[s.id]; }); return p;
  }
  /* blur without a filter (filters are heavy on a TV): draw small, then enlarge smoothly */
  function vaag(doel, im, verh, alfa) {
    try {
      var x = doel.getContext('2d'), w = im.naturalWidth || 100, h = im.naturalHeight || 100, sw = w, sh = w / verh; if (sh > h) { sh = h; sw = h * verh; }
      var bron = im, r = [(w - sw) / 2, (h - sh) / 2, sw, sh];
      [5, 11, 24, 60].forEach(function (n) {
        var c = document.createElement('canvas'); c.width = Math.round(n * Math.max(1, verh)); c.height = n; var y = c.getContext('2d'); y.imageSmoothingEnabled = true; try { y.imageSmoothingQuality = 'high'; } catch (e) {}
        y.drawImage(bron, r[0], r[1], r[2], r[3], 0, 0, c.width, c.height); bron = c; r = [0, 0, c.width, c.height];
      });
      x.imageSmoothingEnabled = true; x.globalAlpha = alfa || 1; x.drawImage(bron, 0, 0, doel.width, doel.height); x.globalAlpha = 1; return true;
    } catch (e) { return false; }
  }
  function rand(doel, im) {
    try {
      var c = document.createElement('canvas'), y = c.getContext('2d'), x = doel.getContext('2d'), w = im.naturalWidth || 100, h = im.naturalHeight || 100, d = Math.max(1, Math.round(Math.min(w, h) * .02)), m = Math.round(Math.min(w, h) * .03);
      c.width = c.height = 2; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (p) { y.drawImage(im, p[0] ? w - m - d : m, p[1] ? h - m - d : m, d, d, p[0], p[1], 1, 1); });
      x.imageSmoothingEnabled = true; x.drawImage(c, .5, .5, 1, 1, 0, 0, doel.width, doel.height); return true;
    } catch (e) { return false; }
  }
  function art(box, s, later) {
    var h = hue(s.name);
    box.textContent = (s.name.replace(/[^\p{L}\p{N}]/gu, '') || '?').slice(0, 2).toUpperCase();
    box.classList.remove('has'); box.sid = s.id; box.klaar = null;
    box.style.background = 'linear-gradient(160deg,hsl(' + h + ',38%,40%),hsl(' + h + ',42%,23%))';
    box.zoek = function () { box.zoek = null; findLogo(s).then(function (im) {
      if (box.sid !== s.id || box.querySelector('img:not(.alb)')) return;
      var c = im.cloneNode(), k = document.createElement('canvas'); k.width = k.height = 48; /* the edge color of the logo fills the tile */
      if (im.naturalWidth && im.naturalWidth < 80) c.className = 'small';
      if (rand(k, im)) { k.className = 'vaag'; box.appendChild(k); }
      box.appendChild(c); box.classList.add('has'); if (box.klaar) box.klaar(im);
    }).catch(function () {}); };
    if (!later) box.zoek();
  }
  /* stations removed at the request of a rights holder: 'station uuid': 1 */
  var GEBLOKT = {};
  /* stations of Russian state media that may not be passed on in the EU (Annex XV of Regulation 833/2014). Other Russian stations are not affected. */
  function verboden(s) {
    function host(u) { return (/^https?:\/\/(?:[^\/@]*@)?([^\/:?#]+)/i.exec(u || '') || ['', ''])[1].toLowerCase(); }
    return [s.url, s.url_resolved, s.homepage].some(function (u) { return /(^|\.)(rian\.ru|ria\.ru|rt\.com|sputniknews\.[a-z]+|sputnikglobe\.com|tvzvezda\.ru|radiozvezda\.ru|tsargrad\.tv|iz\.ru)$|^icecast-(rian|zvezda)\./.test(host(u)); }) ||
      /(радио|radio)\s*["«]?(sputnik|спутник|звезда|zvezda|царьград|tsargrad)(?![\p{L}])|^sputnik (news|international|arabic)|russia today|^(россия|rossiya)[ -]?(1|24)$|^(нтв|рен тв|первый канал)$/iu.test((s.name || '').trim());
  }
  function slim(s) {
    return { id: s.stationuuid, name: (s.name || '').trim() || _('Naamloze zender'), url: s.url_resolved || s.url, url2: s.url,
      favicon: s.favicon || '', hp: s.homepage || '', tags: s.tags || '', cc: s.countrycode || '', br: s.bitrate || 0, codec: s.codec || '', hls: !!s.hls };
  }
  function sub(s, withCountry) {
    var p = [];
    if (withCountry && s.cc) p.push(cname(s.cc));
    var tag = s.tags.split(',')[0].trim(); if (tag) p.push(tag);
    if (s.br > 0 && s.br < 2000) p.push(s.br + ' kbps');
    return p.join(', ') || s.codec || (s.eigen ? _('Eigen zender') : '');
  }
  function veld() { var a = document.activeElement; return a && a.tagName === 'INPUT' ? a : null; } /* the text field being typed in */
  function isFav(s) { return favs.some(function (f) { return f.id === s.id; }); }
  var toastT;
  function toast(t) { $('toast').textContent = t; $('toast').className = 'show'; clearTimeout(toastT); toastT = setTimeout(function () { $('toast').className = ''; }, 2600); }

  var P = { song: 'M9 17.5A3.2 3.2 0 1 1 6.8 14.5V4.6L20 2v12.8a3.2 3.2 0 1 1-2.2-3V7.1L9 8.8z', prev: 'M6 5h3v14H6zM20 5v14L9 12z', play: 'M7 4v16l13-8z', stop: 'M6 6h12v12H6z', next: 'M15 5h3v14h-3zM4 5v14l11-7z',
    fav: 'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z', sleep: 'M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10z',
    screen: 'M5.5 4H21a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 1-.9 1.4L19.8 15.600H20.300V6.200H10.400L8.200 4zM2.100 1.300L22.700 21.900 21.200 23.400 17.600 19.800H3A1.500 1.500 0 0 1 1.500 18.300V5.500Q1.500 4.600 2 4.200L.6 2.800zM3.700 5.900V15.600H13.400zM7 21h10v1.800H7z' };
  function svg(n) { return '<svg viewBox="0 0 24 24"><path d="' + P[n] + '"/></svg>'; }
  function pill(icon, txt, cls) { var d = el('pill' + (cls || '')); if (icon) d.innerHTML = svg(icon); if (txt) { var s = document.createElement('span'); s.textContent = txt; d.appendChild(s); } return d; }
  function flag(cc) { var f = el('flag'); f.style.backgroundImage = 'url(flags/' + cc.toLowerCase() + '.png)'; return f; }
  /* background: the cover (or logo), blurred across the whole screen */
  var bgK = '', bgOn = 'bgB';
  var beeldOn = 0;
  function achtergrond(k, im, h, hoes) {
    if (k !== bgK) { $('venster').style.backgroundImage = 'linear-gradient(180deg,hsl(' + h + ',40%,25%),rgba(21,21,24,0) 56%)';
      var bi = $('beeld').querySelectorAll('.bi'), v = bi[beeldOn], nw = bi[beeldOn = 1 - beeldOn]; v.className = 'bi'; nw.style.backgroundImage = im && hoes ? 'url("' + encodeURI(im.src).replace(/"/g, '') + '")' : 'none'; nw.className = 'bi aan'; }
    if (k === bgK) return; bgK = k; var n = bgOn === 'bgA' ? 'bgB' : 'bgA', c = $(n), x = c.getContext('2d'), w = c.width, H = c.height;
    var g = x.createLinearGradient(0, 0, w, H); g.addColorStop(0, 'hsl(' + h + ',48%,40%)'); g.addColorStop(.55, 'hsl(' + (h + 35) + ',48%,26%)'); g.addColorStop(1, 'hsl(' + (h + 70) + ',50%,18%)');
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, 0, w, H);
    if (im) vaag(c, im, 16 / 9, hoes ? 1 : .4);
    if (stijl === 'licht') { x.globalAlpha = 1; x.fillStyle = 'rgba(250,247,243,.76)'; x.fillRect(0, 0, w, H); c.className = 'bg on'; $(bgOn).className = 'bg'; bgOn = n; return; }
    x.globalCompositeOperation = 'multiply'; x.fillStyle = '#9a96a6'; x.fillRect(0, 0, w, H); x.globalCompositeOperation = 'source-over';
    g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(8,6,16,.34)'); g.addColorStop(.45, 'rgba(8,6,16,.16)'); g.addColorStop(1, 'rgba(8,6,16,.74)'); x.fillStyle = g; x.fillRect(0, 0, w, H);
    c.className = 'bg on'; $(bgOn).className = 'bg'; bgOn = n;
  }

  /* ---------- screens: a screen is a list of rows; only visible rows are in the DOM ---------- */
  var STIJLEN = [['glas', 'Glas', 'Grote hoes, zachte kleuren'], ['bios', 'Bioscoop', 'Donker, met beeld over het hele scherm'], ['speler', 'Muziekspeler', 'Menu links, speelbalk onderin'],
    ['vinyl', 'Vinyl', 'Draaiende plaat, warme kleuren'], ['licht', 'Licht', 'Lichte kaarten, rustig overdag'], ['galerij', 'Galerij', 'Blader door grote hoezen'], ['tuner', 'Tuner', 'Klassieke afstemschaal met naald'],
    ['oled', 'OLED', 'Echt zwart, rustig voor je scherm']];
  var PLAATJE = { glas: 'glass', bios: 'cinema', speler: 'player', vinyl: 'vinyl', licht: 'light', galerij: 'gallery', tuner: 'tuner', oled: 'oled' }, PL = null;
  var stijl, COLS, STEP, X0, Y0, MID, ONDER, RT, RG, RL; /* columns, step, left, top, middle, bottom edge, row heights */
  function zetStijl(n) {
    if (!STIJLEN.some(function (x) { return x[0] === n; })) n = 'glas'; stijl = n;
    var m = { glas: [7, 236, 148, 150, 520, 1080, 386, 318, 254], bios: [5, 331, 148, 150, 512, 1080, 384, 276, 276], speler: [6, 236, 488, 64, 430, 896, 386, 318, 254], licht: [6, 275, 148, 150, 540, 1080, 430, 358, 286] }[n] || [7, 236, 148, 150, 520, 1080, 386, 318, 254];
    COLS = m[0]; STEP = m[1]; X0 = m[2]; Y0 = m[3]; MID = m[4]; ONDER = m[5]; RT = m[6]; RG = m[7]; RL = m[8]; document.documentElement.className = 'st-' + n; feest();
  }
  /* Vinyl: on Home the record fills the left half, so there is room for four columns */
  /* Christmas decoration, on top of any style: lights, a hat on the cover and snow on one small canvas, about 30 pictures per second */
  var feestT = 0, rustT = 0, kerst = load('kerst', false);
  function feest() {
    var c = $('feest'), x = c.getContext('2d'), W = c.width, H = c.height, l = [], vorig = 0; cancelAnimationFrame(feestT); clearInterval(rustT); x.clearRect(0, 0, W, H);
    document.body.classList.remove('stilstand'); document.body.style.transform = ''; document.body.classList.toggle('kerst', kerst);
    if (stijl === 'oled') { toetsT = Date.now(); rustT = setInterval(function () { /* nobody presses a button: dim and move a little, so nothing burns in */
      var uit = Date.now() - toetsT > 120000, m = Math.floor(Date.now() / 60000); document.body.classList.toggle('stilstand', uit); document.body.style.transform = uit ? 'translate(' + [0, 6, 10, 6, 0, -6, -10, -6][m % 8] + 'px,' + [-6, -3, 0, 4, 6, 4, 0, -3][m % 8] + 'px)' : ''; }, 2000); }
    if (!kerst) return;
    if (!$('slinger').firstChild) for (var b = 0; b < 25; b++) { var i = document.createElement('i'), q = (b % 5) / 4; i.style.left = 20 + b * 78 + 'px'; i.style.top = 6 + Math.round(34 * 4 * q * (1 - q)) + 'px'; i.className = 'k' + b % 4; i.style.animationDelay = -(b * 7 % 11) / 3 + 's'; $('slinger').appendChild(i); }
    for (var n = 0; n < 80; n++) l.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.pow(Math.random(), 2) * 2.6, f: Math.random() * 6.3 });
    (function beeldje(t) {
      feestT = requestAnimationFrame(beeldje); if (document.hidden || !t || t - vorig < 30) return; var d = Math.min(3, (t - vorig) / 33); vorig = t; x.clearRect(0, 0, W, H);
      x.fillStyle = stijl === 'licht' ? '#8fa3b8' : '#fff'; l.forEach(function (p) { p.y += (.25 + p.r * .34) * d; p.x += Math.sin(t / 1900 + p.f) * .28 * d; if (p.y > H + 4) { p.y = -4; p.x = Math.random() * W; } x.globalAlpha = .25 + p.r * .16; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); }); x.globalAlpha = 1;
    })(0);
  }
  var toetsT = Date.now(); document.addEventListener('keydown', function () { toetsT = Date.now(); if (stijl === 'oled') { document.body.classList.remove('stilstand'); document.body.style.transform = ''; } }, true);
  function indeling(k) { document.documentElement.classList.toggle('thuis', k === 'home'); if (stijl === 'vinyl') { var h = k === 'home'; COLS = h ? 4 : 7; STEP = h ? 224 : 236; X0 = h ? 1010 : 148; } }
  if (load('stijl', '') === 'kerst') { kerst = true; save('kerst', true); save('stijl', 'glas'); } /* it was a style of its own in 3.7.0 */
  zetStijl(load('stijl', 'glas'));
  var TABS = [['home', 'Home'], ['fav', 'Favorieten'], ['nrs', 'Nummers'], ['zoek', 'Zoeken'], ['landen', 'Landen'], ['inst', 'Instellingen']];
  var scr = { k: '' }, rows = [], fr = null, zone = 'body', tabI = 0, offY = 0, landen = [], memo = {}, moved = false;

  function tile(s, withCountry) {
    var d = el('tile'), a = el('art'); art(a, s, true); d.art = a; d.appendChild(a);
    if (isFav(s)) { var h = document.createElement('div'); h.innerHTML = svg('fav'); h.firstChild.setAttribute('class', 'heart'); d.appendChild(h.firstChild); }
    d.appendChild(el('tn', s.name)); d.appendChild(el('ts', sub(s, withCountry))); return d;
  }
  function stationRow(title, items, all, withCountry) {
    return { title: title, h: title ? RT : RG, n: items.length, i: 0, x: 0, st: items, strip: !!title && items.length > COLS,
      make: function (i) { var d = tile(items[i], withCountry); d.sid = items[i].id; return d; },
      ok: function (i) { play(items[i], all || items); }, hue: function (i) { return hue(items[i].name); } };
  }
  function gridRows(items, wc) { var r = []; for (var i = 0; i < items.length; i += COLS) r.push(stationRow('', items.slice(i, i + COLS), items, wc)); return r; }
  function setRows(r, keep) {
    var oldI = rows.indexOf(fr), old = fr;
    rows.forEach(function (x) { if (r.indexOf(x) < 0 && x.node) { x.node.remove(); x.node = null; } });
    rows = r; var y = Y0; rows.forEach(function (x) { x.y = y; y += x.h; if (x.node) x.node.style.top = x.y + 'px'; }); rows.H = y;
    if (rows.indexOf(fr) < 0) { fr = keep && rows[Math.min(Math.max(oldI, 0), rows.length - 1)] || rows.find(function (x) { return x.n; }) || null; if (keep && fr && old) fr.i = Math.min(old.i, fr.n - 1); }
    if (!fr && zone === 'body') zone = 'top';
    paint();
  }
  function mount(r) {
    var d = r.node = el('row'); d.style.top = r.y + 'px'; d.style.height = r.h + 'px';
    if (r.build) { r.items = r.build(d); }
    else {
      if (r.title) { var h = document.createElement('h2'); h.textContent = r.title; d.appendChild(h); }
      var s = r.sEl = el('strip'); s.style.top = r.title ? '66px' : '0'; r.items = [];
      for (var i = 0; i < r.n; i++) { var t = r.make(i); t.style.left = X0 + i * STEP + 'px'; s.appendChild(t); r.items.push(t); }
      d.appendChild(s);
    }
    r.items.forEach(function (e, i) {
      e.onmouseenter = function () { if (moved && !npOpen && !r.schik) { zone = 'body'; fr = r; r.i = i; paint(true); } };
      e.onclick = function () { if (longDone) return; zone = 'body'; fr = r; r.i = i; paint(true); r.ok(i); };
    });
    $('body').appendChild(d);
  }
  function paint(still) {
    if (!still) { offY = zone === 'top' && stijl !== 'speler' || !fr ? 0 : Math.max(0, Math.min(fr.y + fr.h / 2 - MID, Math.max(0, rows.H + 40 - ONDER))); if (fr && rows.indexOf(fr) <= (scr.k !== 'home' ? 0 : stijl === 'speler' ? 2 : 1)) offY = 0; }
    $('body').style.transform = 'translateY(' + -offY + 'px)';
    rows.forEach(function (r) {
      var vis = (r.n || r.kop) && r.y + r.h > offY - 500 && r.y < offY + 1500;
      if (vis && !r.node) mount(r); else if (!vis && r.node && r !== fr) { r.node.remove(); r.node = null; }
      if (!r.node) return;
      if (r.strip) { if (!still) r.x = Math.max(0, Math.min(r.i - 2, r.n - COLS)); r.sEl.style.transform = 'translateX(' + -r.x * STEP + 'px)'; }
      r.items.forEach(function (e, i) { e.classList.toggle('foc', zone === 'body' && r === fr && i === r.i); if (e.art && e.art.zoek && r.y < offY + 1200 && r.y + r.h > offY - 200 && (r.schik ? Math.abs(i - r.i) < 5 : !r.strip || i >= r.x - 1 && i <= r.x + COLS + 1)) e.art.zoek(); if (e.sid) e.classList.toggle('on', !!cur && want && e.sid === cur.id); });
      if (r.schik) r.schik();
    });
    $('top').className = offY > 40 && zone !== 'top' || scr.k === 'kies' && !CC ? 'hide' : '';
    var t = $('tabs'); if (!t.firstChild) { t.appendChild(el('licht')); TABS.forEach(function (x, i) { var d = el('tab', _(x[1])); d.onclick = function () { tabI = i; go(x[0]); }; t.appendChild(d); }); }
    var tl = t.querySelectorAll('.tab'); [].forEach.call(tl, function (d, i) { d.className = 'tab' + (TABS[i][0] === tabVan(scr.k) ? ' sel' : '') + (zone === 'top' && tabI === i ? ' foc' : ''); });
    var li = zone === 'top' && tabI >= 0 && tabI < TABS.length ? tabI : TABS.findIndex(function (x) { return x[0] === tabVan(scr.k); }), lt = tl[li], lz = li + taal + stijl;
    if (lt) { var lb = t.firstChild; if (paint.l !== lz || !lb.style.width) { paint.l = lz; lb.style.width = lt.offsetWidth + 'px'; lb.style.transform = 'translate(' + lt.offsetLeft + 'px,' + lt.offsetTop + 'px)'; } lb.className = 'licht' + (zone === 'top' && tabI < TABS.length ? ' foc' : ''); }
    if (stijl === 'speler') zijkant(); $('beeld').className = stijl === 'bios' && (npOpen || scr.k === 'home' && offY < 40) ? 'aan' : '';
    $('mini').className = (zone === 'top' && tabI === TABS.length ? 'foc' : '') + (miniKan() ? '' : ' weg');
    if (fr && rows.length - rows.indexOf(fr) < 6 && scr.more) scr.more();
  }
  function tabVan(k) { return k === 'land' ? 'landen' : k === 'kies' || k === 'stijl' || k === 'taal' ? 'inst' : k === 'eigen' ? 'fav' : k; }
  function zijFavs() { return stijl === 'speler' ? favs.slice(0, 5) : []; }
  function zijkant() {
    var b = $('zijfav'), l = zijFavs(), k = l.map(function (f) { return f.id; }).join() + taal;
    if (b.k !== k) { b.k = k; b.textContent = ''; if (l.length) b.appendChild(el('zkop', _('Favorieten'))); b.it = l.map(function (f, i) { var d = el('zf'), a = el('art'); art(a, f); d.appendChild(a); d.appendChild(el('zft', f.name)); d.onclick = function () { play(f, favs.slice()); }; b.appendChild(d); return d; }); }
    (b.it || []).forEach(function (d, i) { d.classList.toggle('foc', zone === 'top' && tabI === TABS.length + i); d.classList.toggle('on', !!cur && want && l[i] && l[i].id === cur.id); });
    if (BAR) BAR.kn.forEach(function (e, i) { e.classList.toggle('foc', zone === 'bar' && i === barI); });
  }
  function miniKan() { return stijl !== 'speler' && !!cur && scr.k !== 'home' && !(scr.k === 'kies' && !CC); }
  function redraw() { rows.forEach(function (r) { if (r.node && !r.vast) { r.node.remove(); r.node = null; } }); paint(true); }
  function message(t) { $('msg').textContent = t || ''; }
  function go(k, arg) {
    if (scr.k === 'landen' && fr) memo.landen = fr && rows.indexOf(fr) * COLS + fr.i;
    if (scr.ctl) scr.ctl.abort();
    scr = { k: k, ctl: new AbortController(), eerste: k === 'stijl' && arg }; fr = null; message(''); document.body.classList.remove('sorteer'); if (veld()) veld().blur(); setRows([]); zone = 'body'; var bd = $('body'); bd.classList.remove('komt'); void bd.offsetWidth; bd.classList.add('komt');
    tabI = Math.max(0, TABS.findIndex(function (t) { return t[0] === tabVan(k); })); indeling(k);
    ({ home: home, kies: function () { countries(true); }, inst: instellingen, stijl: stijlScherm, taal: taalScherm, nrs: nummersScherm, landen: function () { countries(false); }, land: land, fav: favorites, eigen: eigenScherm, zoek: searchScreen })[k](arg);
  }
  function find(q, sc) {
    return api('stations/search?hidebroken=true&' + q, sc.ctl.signal).then(function (l) {
      var seen = {}; return { n: l.length, l: l.filter(function (s) { var ok = !seen[s.stationuuid] && !GEBLOKT[s.stationuuid] && !verboden(s) && (s.url_resolved || s.url); seen[s.stationuuid] = 1; return ok; }).map(slim) };
    });
  }

  /* ---------- played and saved songs (stay on the TV) ---------- */
  var gedraaid = load('gedraaid', []), bewaard = load('bewaard', []), hoesAan = load('hoezen', true);
  gedraaid.concat(bewaard).forEach(function (n) { if (/mzstatic\.com/.test(n.u)) n.u = ''; }); /* covers from older versions */
  function sl(n) { return (n.a + '|' + n.t).toLowerCase(); }
  function isBewaard(n) { var k = sl(n); return bewaard.some(function (b) { return sl(b) === k; }); }
  function huidig() { var k = sl(nummer), g = gedraaid[0]; return g && sl(g) === k ? g : { t: nummer.t, a: nummer.a, u: /^data:/.test(hoesUrl) ? '' : hoesUrl, z: cur, d: Date.now() }; }
  function gehoord(n) {
    if (!cur || !n || (gedraaid[0] && sl(gedraaid[0]) === sl(n) && gedraaid[0].z.id === cur.id)) return;
    gedraaid = [{ t: n.t, a: n.a, u: '', z: cur, d: Date.now() }].concat(gedraaid).slice(0, 100); save('gedraaid', gedraaid); if (scr.nieuwNr) scr.nieuwNr();
  }
  function hoesBij(n, u) {
    var k = sl(n), w = false; [gedraaid, bewaard].forEach(function (l) { l.forEach(function (x) { if (sl(x) === k && u && x.u !== u) { x.u = u; w = true; } }); });
    if (w) { save('gedraaid', gedraaid); save('bewaard', bewaard); if (scr.nieuwNr) scr.nieuwNr(); }
  }
  function bewaar(n) {
    var k = sl(n), had = isBewaard(n); bewaard = had ? bewaard.filter(function (b) { return sl(b) !== k; }) : [n].concat(bewaard).slice(0, 500); save('bewaard', bewaard);
    toast(_(had ? 'Nummer verwijderd' : 'Nummer bewaard')); if (scr.bewaard) scr.bewaard(); else redraw(); paintPlayer();
  }
  function wanneer(d) { var x = new Date(d), u = ('0' + x.getHours()).slice(-2) + ':' + ('0' + x.getMinutes()).slice(-2); return new Date().toDateString() === x.toDateString() ? u : x.getDate() + '/' + (x.getMonth() + 1) + ' ' + u; }
  function nrTegel(n) {
    var d = el('tile'), a = el('art'); art(a, n.z, true); var logo = a.zoek; d.art = a; d.appendChild(a);
    a.zoek = function () { a.zoek = null; if (!hoesAan) return logo(); function zet(im) { var i = im.cloneNode(); i.className = 'alb aan'; a.appendChild(i); } function eigen() { var e = eigenHoes(n); if (e) tryImgNow(e, 90).then(zet, logo); else logo(); }
      if (n.u) hoesImg(n.u, 250).then(zet, eigen); else eigen(); };
    if (isBewaard(n)) { var h = document.createElement('div'); h.innerHTML = svg('fav'); h.firstChild.setAttribute('class', 'heart'); d.appendChild(h.firstChild); }
    d.appendChild(el('tn', n.t)); d.appendChild(el('ts', n.a || n.z.name)); return d;
  }
  function nrRij(titel, items) {
    return { title: titel, h: titel ? RT : RG, n: items.length, i: 0, x: 0, nr: items, strip: !!titel && items.length > COLS, make: function (i) { return nrTegel(items[i]); }, ok: function (i) { nrPopup(items[i]); } };
  }
  /* QR code: opens a search for the song on the phone */
  var DIENSTEN = [['Spotify', 'https://open.spotify.com/search/'], ['Apple Music', 'https://music.apple.com/search?term='], ['YouTube Music', 'https://music.youtube.com/search?q=']], qrI = Math.min(load('qr', 0), DIENSTEN.length - 1);
  function qr(n) {
    var t = (n.a + ' ' + n.t).replace(/\s+/g, ' ').trim(), m = null; while (t && !m) { try { m = NexoraQR(DIENSTEN[qrI][1] + encodeURIComponent(t)); } catch (e) {} if (!m) t = t.slice(0, -1); }
    if (!m) return null; var c = document.createElement('canvas'), w = m.length + 8, k = Math.max(6, Math.ceil(720 / w)), x; c.width = c.height = w * k; x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, w * k, w * k); x.fillStyle = '#000'; m.forEach(function (r, i) { r.forEach(function (b, j) { if (b) x.fillRect((j + 4) * k, (i + 4) * k, k, k); }); }); return c;
  }
  function nrPopup(n, knop) {
    var speelt = want && cur && cur.id === n.z.id, code = qr(n);
    popup({ titel: n.t, sub: n.a, tekst: _('Gehoord op {x}', n.z.name) + ', ' + wanneer(n.d) + (code ? '\n\n' + _('Scan met je telefoon om dit nummer te zoeken in {x}.', DIENSTEN[qrI][0]) : ''), hoes: hoesAan && (n.u || eigenHoes(n)), qr: code, knoppen: [
      [_(isBewaard(n) ? 'Niet meer bewaren' : 'Nummer bewaren'), function () { popDicht(); bewaar(n); }],
      speelt ? [_('Titel later tonen: {x} s', extra()), function () { laterZ[cur.id] = volgendeStap(extra()); save('titelZender', laterZ); toast(_('Geldt vanaf het volgende nummer op deze zender')); nrPopup(n, 1); }] : null,
      speelt ? null : [_('Zender afspelen'), function () { popDicht(); play(n.z, [n.z]); }], [_('Sluiten'), popDicht]].filter(Boolean), i: knop || 0 });
  }
  function nummersScherm() {
    var sc = scr, soort = load('nrsoort', 0), kop = { h: 104, n: 2, i: soort, build: function (d) {
      var w = el('chips'); d.appendChild(w); return ['Net gedraaid', 'Bewaard'].map(function (t, i) { var e = pill('', _(t), i === soort ? ' sel' : ''); w.appendChild(e); return e; }); },
      ok: function (i) { soort = i; save('nrsoort', i); if (kop.node) { kop.node.remove(); kop.node = null; } fr = kop; toon(); } };
    function toon() {
      var l = (soort ? bewaard : gedraaid).slice(), g = [], oi = rows.indexOf(fr), oc = fr ? fr.i : 0; for (var i = 0; i < l.length; i += COLS) g.push(nrRij('', l.slice(i, i + COLS)));
      message(l.length ? '' : _(soort ? 'Nog geen bewaarde nummers. Houd OK ingedrukt op een nummer om het te bewaren.' : 'Nog niets gedraaid. Zet een zender aan; nummers verschijnen hier vanzelf.'));
      var r = [kop].concat(g); if (fr !== kop) { fr = r[Math.max(0, Math.min(oi, r.length - 1))]; fr.i = Math.min(oc, fr.n - 1); } setRows(r);
    }
    sc.bewaard = toon; sc.nieuwNr = function () { if (!soort && fr === kop) toon(); };
    fr = kop; toon();
  }

  /* Home */
  var CC = load('thuis', ''), cache = {}, HOME;
  function gokLand() { return load('tvLand', '') || (/-([A-Z]{2})$/i.exec(tvLoc) || [0, ''])[1].toUpperCase(); }
  var GOK = gokLand(); /* suggestion based on the country or language of the TV */
  function zetTaal(t) { taal = t; document.documentElement.lang = taal; maakHome(); landen = []; memo = {}; $('tabs').textContent = ''; $('zijfav').k = ''; paintPlayer.k = ''; paintPlayer(); }
  /* ask the TV for its menu language and country */
  function vraagTv() {
    if (!window.PalmServiceBridge) return; var open = 2, klaar = false;
    function pas() {
      if (klaar) return; klaar = true; var t = load('taal', ''), g = gokLand(), w = scr.k; t = TAALNAAM[t] ? t : tvTaal(); var nieuwLand = !CC && g !== GOK; GOK = g;
      if (t === taal && !(nieuwLand && w === 'kies') || pop || npOpen || !(w === 'home' || w === 'kies' || w === 'stijl')) return;
      var eerste = scr.eerste; zetTaal(t); go(w, eerste);
    }
    function vraag(p, f) { var b = new PalmServiceBridge(); bruggen.push(b); b.onservicecallback = function (m) { bruggen = bruggen.filter(function (x) { return x !== b; }); try { f(JSON.parse(m).settings); } catch (e) {} if (!--open) pas(); }; b.call('luna://com.webos.settingsservice/getSystemSettings', JSON.stringify(p)); }
    try {
      vraag({ keys: ['localeInfo'] }, function (s) { var u = s.localeInfo.locales.UI; if (/^[a-z]{2}/i.test(u)) { tvLoc = u; save('tvLoc', u); } });
      vraag({ category: 'option', keys: ['smartServiceCountryCode2'] }, function (s) { var c = String(s.smartServiceCountryCode2 || '').toUpperCase(); if (/^[A-Z]{2}$/.test(c) && cname(c) !== c) save('tvLand', c); });
    } catch (e) {}
    setTimeout(pas, 1500);
  }
  function maakHome() {
    HOME = [[_('Populair in {x}', inLand(CC)), CC, ''], ['Hits', CC, 'hits'], ['Pop', CC, 'pop'], ['Dance', CC, 'dance'], ['Rock', CC, 'rock'], [_('Jaren 80'), CC, '80s'], ['Jazz', CC, 'jazz'], [_('Nieuws'), CC, 'news'], [_('Wereldwijd populair'), '', '']];
  }
  function inLand(c) { if (taal !== 'nl' && taal !== 'en') return cname(c); var de = taal === 'nl' ? { GB: 'het ', US: 'de ', AE: 'de ', PH: 'de ', VA: '' } : { GB: 'the ', US: 'the ', NL: 'the ', AE: 'the ', PH: 'the ', DO: 'the ', BS: 'the ', MV: 'the ' }; return (de[c] || '') + cname(c); }
  function land2(cc) { CC = cc; save('thuis', cc); maakHome(); }
  maakHome();
  function topZender() { return cur || cache[CC] && cache[CC][0]; }
  /* the player block: cover, station, song and buttons. Used on Home and on the player screen. */
  function blok(d) {
    d.hoes = el('hoes'); d.gloed = document.createElement('canvas'); d.gloed.className = 'gloed'; d.gloed.width = d.gloed.height = 96; d.hoes.appendChild(d.gloed); d.hart = el('art'); d.hoes.appendChild(d.hart); d.appendChild(d.hoes); var inf = el('inf'), z = el('zl');
    d.logo = el('art'); d.naam = el('zn'); d.stat = el('zs'); d.eq = el('eq'); for (var q = 0; q < 4; q++) d.eq.appendChild(document.createElement('i')); d.st = document.createElement('span'); d.stat.appendChild(d.eq); d.stat.appendChild(d.st); z.appendChild(d.logo); z.appendChild(d.naam); z.appendChild(d.stat); inf.appendChild(z);
    d.tt = el('tt'); d.ar = el('ar'); d.ex = el('ex'); inf.appendChild(d.tt); inf.appendChild(d.ar); inf.appendChild(d.ex); var gr, k = el('kns'); inf.appendChild(k); d.appendChild(inf);
    d.kn = ['prev', 'play', 'next', 'fav', 'song', 'sleep', 'screen'].map(function (n, i) { var b = el('kn' + (i === 1 ? ' groot' : '')); if (i === 3) k.appendChild(gr = el('groep')); (i > 2 ? gr : k).appendChild(b); return b; }); vulBlok(d); return d;
  }
  function vulBlok(d) {
    var s = topZender(); if (!s) return; var nu = cur && s.id === cur.id, n = nu && want ? nummer : null;
    if (d.sid !== s.id) { d.sid = s.id; art(d.logo, s); art(d.hart, s); d.hart.klaar = function (im) { d.lim = im; d.lid = s.id; hoes(d, s, n); }; }
    d.naam.textContent = s.name; d.className = d.className.replace(/ (nr|lang)\b/g, '') + (n ? ' nr' : '') + ((n && stijl !== 'bios' ? n.t : s.name).length > 19 ? ' lang' : '');
    d.st.textContent = nu ? { stil: _('Gestopt'), vullen: _('Buffer vullen…'), speelt: _('Live'), fout: _('Nu niet bereikbaar') }[state] : _('Meest beluisterd in {x}', inLand(CC)); d.stat.className = 'zs' + (nu && state === 'fout' ? ' mis' : nu && state === 'speelt' ? ' aan' : '');
    var bi = stijl === 'bios' && d !== BAR; d.tt.textContent = n && !bi ? n.t : s.name; d.ar.textContent = n ? bi ? n.t : n.a : sub(s, true); d.ex.textContent = n && bi ? n.a : ''; d.naam.textContent = bi ? sub(s, true) : s.name;
    btnDefs().forEach(function (b, i) { var e = d.kn[i], k = b[0] + (b[1] || '') + (i === 1 ? taal : ''); if (e.k !== k) { e.k = k; e.innerHTML = svg(b[0]) + (b[1] ? '<span>' + b[1] + '</span>' : '') + (i === 1 ? '<em>' + _(want ? 'Stop' : 'Luisteren') + '</em>' : ''); } e.classList.toggle('act', !!b[3]); e.classList.toggle('breed', !!b[1]); });
    hoes(d, s, n);
  }
  function gloei(c, im) { /* soft glow in the colors of the cover */
    var x = c.getContext('2d'), n = c.width; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, n, n); if (!im || !vaag(c, im, 1)) return;
    var g = x.createRadialGradient(n / 2, n / 2, n * .18, n / 2, n / 2, n * .5); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.62, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalCompositeOperation = 'destination-in'; x.fillStyle = g; x.fillRect(0, 0, n, n); x.globalCompositeOperation = 'source-over';
  }
  function hoes(d, s, n) {
    var u = n && hoesUrl, k = u || 'logo:' + s.id + (d.lid === s.id ? '+' : ''); if (d.hk === k) return; d.hk = k;
    function weg() { [].slice.call(d.hoes.querySelectorAll('img.alb')).forEach(function (i) { i.className = 'alb'; setTimeout(function () { i.remove(); }, 700); }); }
    if (!u) { weg(); gloei(d.gloed, d.lid === s.id ? d.lim : null); achtergrond(k, d.lid === s.id ? d.lim : null, hue(s.name), false); return; }
    hoesImg(u, 600).then(function (im) {
      if (d.hk !== k) return; weg(); gloei(d.gloed, im); var i = im.cloneNode(); i.className = 'alb'; d.hoes.appendChild(i); setTimeout(function () { i.className = 'alb aan'; }, 30); achtergrond(k, im, hue(s.name), true);
    }, function () { if (d.hk === k) { Object.keys(hoesC).forEach(function (x) { if (hoesC[x] === u) delete hoesC[x]; }); hoesUrl = /^data:/.test(u) ? '' : eigenHoes(n); d.hk = ''; hoes(d, s, hoesUrl ? n : null); } });
  }
  function doeKnop(i) { if (i === 6) return schermUit(); var s = topZender(); if (!s) return; if (cur) btnDefs()[i][2](); else if (i === 3) toggleFav(s); else if (i < 3) play(s, cache[CC]); paintPlayer(); if (stijl === 'speler') paint(true); }
  function groet() { var u = new Date().getHours(); return { h: 92, n: 0, i: 0, kop: 1, build: function (d) { d.appendChild(el('groet', _(u < 12 ? 'Goedemorgen' : u < 18 ? 'Goedemiddag' : 'Goedenavond'))); return []; } }; }
  function snelRijen() { /* Player style: six shortcuts */
    var z = {}, l = favs.concat(recent, cache[CC] || []).filter(function (x) { if (z[x.id]) return false; z[x.id] = 1; return true; }).slice(0, 6), r = [];
    for (var i = 0; i < l.length; i += 3) (function (a) {
      r.push({ h: i + 3 < l.length ? 120 : 150, n: a.length, i: 0, snel: 1, st: a, ok: function (j) { play(a[j], l); }, build: function (d) { return a.map(function (f, j) { var e = el('snel'), t = el('art'); art(t, f); e.appendChild(t); e.appendChild(el('snt', f.name)); e.sid = f.id; e.style.left = 488 + j * 468 + 'px'; d.appendChild(e); return e; }); } });
    })(l.slice(i, i + 3));
    return r;
  }
  /* Gallery and Tuner: favorites first, then the popular stations; the chosen one is always in the middle */
  function wiel() {
    var z = {}, l = favs.concat(cache[CC] || []); if (cur && !l.some(function (x) { return x.id === cur.id; })) l.unshift(cur);
    l = l.filter(function (x) { if (z[x.id]) return false; z[x.id] = 1; return true; }).slice(0, 24); if (!l.length) return null;
    var g = stijl === 'galerij', top = topZender(), r = { h: g ? 506 : 318, n: l.length, i: Math.max(0, l.findIndex(function (x) { return top && x.id === top.id; })), st: l, wiel: 1, vast: 1, ok: function (i) { play(l[i], l); } };
    r.build = function (d) {
      var s = r.sEl = el(g ? 'cfs' : 'dzs'); if (!g) { d.appendChild(el('schaal')); r.tk = el('streep'); d.appendChild(r.tk); } d.appendChild(s); if (!g) d.appendChild(el('naald')); r.vi = r.i;
      return l.map(function (f, i) { var e = el(g ? 'cf' : 'dz'), a = el('art'); art(a, f, true); e.art = a; e.sid = f.id; e.appendChild(a); e.appendChild(el('tn', f.name)); if (!g) e.style.left = 810 + i * 330 + 'px'; s.appendChild(e); return e; });
    };
    r.schik = function () {
      var c = topZender(), q = fr !== r || zone !== 'body' ? l.findIndex(function (x) { return c && x.id === c.id; }) : -1; if (q >= 0) r.i = q;
      if (g) r.items.forEach(function (e, i) {
        var d = i - r.i, a = Math.abs(d), k = d < 0 ? -1 : 1, m = [[0, 0, 1], [385, 38, .84], [665, 46, .7], [860, 50, .58]][Math.min(a, 3)];
        e.style.transform = 'perspective(1500px) translateX(' + k * m[0] + 'px) rotateY(' + -k * m[1] + 'deg) scale(' + m[2] + ')'; e.style.zIndex = 9 - Math.min(a, 8); e.style.opacity = a > 2 ? 0 : 1; e.classList.toggle('mid', !a); e.classList.toggle('ver', a > 1); e.classList.toggle('zelf', !!c && e.sid === c.id);
        var u = want && cur && e.sid === cur.id ? hoesUrl : ''; if ((e.hu || '') === u) return; e.hu = u; [].slice.call(e.querySelectorAll('.alb')).forEach(function (x) { x.remove(); });
        if (u) hoesImg(u, 400).then(function (im) { if (e.hu !== u) return; var y = im.cloneNode(); y.className = 'alb aan'; e.art.appendChild(y); }, function () {});
      }); else {
        r.sEl.style.transform = 'translateX(' + -r.i * 330 + 'px)'; r.items.forEach(function (e, i) { e.classList.toggle('mid', i === r.i); });
        if (r.vi !== r.i) { var st = r.tk.style; st.transition = 'none'; st.transform = 'translateX(' + (r.i > r.vi ? 330 : -330) + 'px)'; void r.tk.offsetWidth; st.transition = ''; st.transform = 'none'; r.vi = r.i; }
      }
    };
    return r;
  }
  function hero() {
    return { h: { bios: 552, galerij: 412, tuner: 440, licht: 508 }[stijl] || 536, n: 7, i: 1, vast: 1, ok: doeKnop,
      build: function (d) { scr.blok = blok(el('blok')); d.appendChild(scr.blok); return scr.blok.kn; } };
  }
  function home() {
    var sc = scr, slots = HOME.map(function () { return null; }), err = 0;
    function draw() {
      if (sc !== scr) return;
      var r = [], h = cur || (cache[CC] && cache[CC][0]);
      if (h && stijl === 'speler') r = (sc.snel = sc.snel || [groet()].concat(snelRijen())).slice(); else if (h) r.push(sc.hero || (sc.hero = hero()));
      var wl = stijl === 'galerij' || stijl === 'tuner', oud = sc.wiel; if (wl && h) { if (!oud) { sc.wiel = wiel(); if (fr && fr.wiel && sc.wiel) { var fi = fr.st[fr.i].id, ni = sc.wiel.st.findIndex(function (x) { return x.id === fi; }); if (ni >= 0) sc.wiel.i = ni; fr = sc.wiel; } } if (sc.wiel) { if (stijl === 'galerij') r.unshift(sc.wiel); else r.push(sc.wiel); } }
      if (favs.length && stijl !== 'speler' && !wl) r.push(sc.f || (sc.f = stationRow(_('Favorieten'), favs.slice(), null, true)));
      if (recent.length > 1) r.push(sc.r || (sc.r = stationRow(_('Laatst geluisterd'), recent.slice(0, 20), null, true)));
      if (gedraaid.length > 1) r.push(sc.s || (sc.s = nrRij(_('Net gedraaid'), gedraaid.slice(0, 20))));
      slots.forEach(function (s) { if (s) r.push(s); });
      message(r.length ? '' : err === HOME.length ? _('De zenders zijn niet bereikbaar. Controleer het internet van je tv en open Home opnieuw.') : _('Zenders laden…'));
      if (!r.length) return;
      var first = !rows.length; if (!sc.tik && h && zone === 'body') { fr = r.filter(function (x) { return x.n; })[0]; } setRows(r); /* start at the top until a key is pressed */ if (first && zone === 'top' && fr) { zone = 'body'; paint(); }
    }
    sc.draw = function () { sc.f = sc.r = sc.s = sc.snel = sc.wiel = null; var i = rows.indexOf(fr), t = fr && fr.title, c = fr ? fr.i : 0; draw(); fr = t && rows.find(function (x) { return x.title === t; }) || rows[Math.max(0, Math.min(i, rows.length - 1))] || null; if (fr) fr.i = Math.min(c, fr.n - 1); redraw(); paint(); };
    sc.bewaard = function () { sc.draw(); }; sc.nieuwNr = function () { if (npOpen || fr && fr === sc.s) return; sc.s = null; draw(); };
    draw();
    HOME.forEach(function (x, i) {
      var key = x[1] + x[2];
      (cache[key] ? Promise.resolve({ l: cache[key] }) : find('limit=30&order=clickcount&reverse=true' + (x[1] ? '&countrycode=' + x[1] : '') + (x[2] ? '&tag=' + x[2] : ''), sc)).then(function (o) {
        cache[key] = o.l; if (o.l.length) slots[i] = stationRow(x[0], o.l, null, !x[1]); if (!i) { sc.wiel = null; if (stijl === 'speler' || stijl === 'vinyl') { sc.snel = null; paintPlayer(); } } draw();
      }).catch(function () { err++; draw(); });
    });
  }

  /* Countries */
  function countries(kies) {
    var sc = scr, eerste = kies && !CC; if (!landen.length) message(_('Landen laden…'));
    (landen.length ? Promise.resolve(landen) : api('countries?hidebroken=true', sc.ctl.signal).then(function (l) {
      var by = {};
      l.forEach(function (c) { var cc = (c.iso_3166_1 || '').toUpperCase(); if (!/^[A-Z]{2}$/.test(cc) || !c.stationcount) return; if (by[cc]) by[cc].count += c.stationcount; else by[cc] = { cc: cc, name: cname(cc, c.name), count: c.stationcount }; });
      landen = Object.keys(by).map(function (k) { return by[k]; });
      return landen;
    })).then(function () {
      var top = CC || GOK; landen.forEach(function (c) { c.name = cname(c.cc, c.name); });
      landen.sort(function (a, b) { return (b.cc === top) - (a.cc === top) || a.name.localeCompare(b.name, taal); });
      if (sc !== scr) return; message(''); var r = [];
      if (kies) r.push({ h: 150, n: 0, i: 0, kop: 1, build: function (d) { var k = el('kies'); k.appendChild(el('kt', _('Kies je land'))); k.appendChild(el('ks', _('Home toont dan de populairste zenders uit dat land. Je kunt dit later wijzigen bij Instellingen.'))); d.appendChild(k); return []; } });
      for (var i = 0; i < landen.length; i += COLS) (function (a) {
        r.push({ h: RL, n: a.length, i: 0, x: 0, ok: function (i) { if (kies) { land2(a[i].cc); if (eerste) go('stijl', true); else go('inst'); } else go('land', a[i]); }, hue: function (i) { return hue(a[i].cc + a[i].name); },
          make: function (i) { var d = el('tile land'); d.appendChild(flag(a[i].cc)); d.appendChild(el('tn', a[i].name)); d.appendChild(el('ts', zenders(a[i].count))); return d; } });
      })(landen.slice(i, i + COLS));
      var m = kies ? 0 : memo.landen || 0; fr = r[Math.floor(m / COLS) + (kies ? 1 : 0)] || r[r.length - 1]; if (fr) fr.i = Math.min(m % COLS, fr.n - 1); zone = 'body'; setRows(r);
    }).catch(function () { if (sc === scr) message(_('De landen zijn niet bereikbaar. Controleer het internet van je tv en probeer het opnieuw.')); });
  }
  var GENRES = [['Alles', ''], ['Pop', 'pop'], ['Rock', 'rock'], ['Dance', 'dance'], ['Hits', 'hits'], ['Jaren 80', '80s'], ['Jaren 90', '90s'], ['Jazz', 'jazz'], ['Klassiek', 'classical'], ['Nieuws', 'news']];
  function pager(sc, q, headRows, wc, empty) {
    var all = [], off = 0, busy = false, end = false, g = [], tok = sc.tok = {};
    sc.more = function () {
      if (busy || end) return; busy = true; if (!all.length) message(_('Zenders laden…'));
      var P = klein > Date.now() ? 40 : 100; find(q + '&limit=' + P + '&offset=' + off, sc).then(function (o) {
        if (sc !== scr || tok !== sc.tok) return; busy = false; off += P; end = o.n < P;
        var from = Math.floor(all.length / COLS), ids = {}; all.forEach(function (s) { ids[s.id] = 1; });
        o.l.forEach(function (s) { if (!ids[s.id]) all.push(s); });
        var ng = []; for (var i = from * COLS; i < all.length; i += COLS) ng.push(stationRow('', all.slice(i, i + COLS), all, wc));
        var part = g[from], had = part && fr === part ? part.i : -1; g = g.slice(0, from).concat(ng); if (had >= 0) { fr = ng[0]; fr.i = had; }
        message(all.length ? '' : empty); setRows(headRows.concat(g));
      }).catch(function () { if (sc === scr && tok === sc.tok) { busy = false; end = !all.length; if (!all.length) message(_('Laden is mislukt. Probeer het opnieuw.')); } });
    };
    setRows(headRows); sc.more();
  }
  function land(c) {
    var sc = scr, sort = load('sort', 'pop'), genre = '';
    var head = { h: 150, n: 0, i: 0 };
    var chips = { h: 110, n: GENRES.length + 1, i: 1, hue: function () { return hue(c.cc + c.name); },
      build: function (d) {
        var L = el('lh'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = c.name; s.textContent = zenders(c.count);
        L.appendChild(flag(c.cc)); L.appendChild(b); L.appendChild(s); L.style.top = '-145px'; d.appendChild(L);
        var w = el('chips'); d.appendChild(w);
        return [pill('', sort === 'pop' ? _('Populair') : _('A tot Z'))].concat(GENRES.map(function (g) { return pill('', _(g[0]), g[1] === genre ? ' sel' : ''); })).map(function (e) { w.appendChild(e); return e; });
      },
      ok: function (i) { if (!i) { sort = sort === 'pop' ? 'az' : 'pop'; save('sort', sort); } else genre = GENRES[i - 1][1]; if (chips.node) { chips.node.remove(); chips.node = null; } run(); } };
    function run() { pager(sc, 'countrycode=' + c.cc + (sort === 'pop' ? '&order=clickcount&reverse=true' : '&order=name') + (genre ? '&tag=' + genre : ''), [head, chips], false, _('Geen zenders in dit genre. Kies een ander genre.')); }
    fr = chips; zone = 'body'; run();
  }
  function favorites() {
    var sc = scr, kaart = {}, kop = { h: 104, i: 0 };
    kop.build = function (d) {
      var w = el('chips'); d.appendChild(w); kop.l = sc.sorteer ? ['Klaar'] : favs.length > 1 ? ['Eigen zender toevoegen', 'Volgorde wijzigen'] : ['Eigen zender toevoegen'];
      var e = kop.l.map(function (t) { var p = pill('', _(t)); w.appendChild(p); return p; }); if (sc.sorteer) w.appendChild(el('hint', _('Druk op OK bij een zender, verplaats hem met de pijltjes en druk weer op OK.'))); return e;
    };
    kop.ok = function (i) { if (kop.l[i] === 'Eigen zender toevoegen') return go('eigen'); sc.sorteer = !sc.sorteer; sc.pak = null; toon(sc.sorteer ? favs[0].id : null); };
    function rij(items) {
      var r = stationRow('', items, favs, true), maak = r.make; r.make = function (i) { var s = items[i]; return kaart[s.id] || (kaart[s.id] = maak(i)); };
      if (sc.sorteer) { r.st = null; r.ok = function (i) { var id = items[i].id, p = sc.pak; if (p && p !== id) verzet(p, favs.findIndex(function (f) { return f.id === id; })); sc.pak = p ? null : id; toon(p || id); }; } return r;
    }
    function toon(id) { /* focus on station id, or stay in the same place */
      var i = rows.indexOf(fr), c = fr ? fr.i : 0, r = [kop]; kop.n = sc.sorteer || favs.length < 2 ? 1 : 2; if (kop.node) { kop.node.remove(); kop.node = null; }
      for (var q = 0; q < favs.length; q += COLS) r.push(rij(favs.slice(q, q + COLS)));
      var n = id ? favs.findIndex(function (f) { return f.id === id; }) : -1; if (n >= 0) { i = 1 + Math.floor(n / COLS); c = n % COLS; zone = 'body'; }
      fr = r[Math.max(0, Math.min(i, r.length - 1))]; fr.i = Math.max(0, Math.min(c, fr.n - 1)); message(favs.length ? '' : _('Nog geen favorieten. Houd OK ingedrukt op een zender om hem hier te bewaren.')); setRows(r);
      Object.keys(kaart).forEach(function (k) { kaart[k].classList.toggle('pak', k === sc.pak); }); document.body.classList.toggle('sorteer', !!sc.sorteer);
    }
    function verzet(id, n) { var i = favs.findIndex(function (f) { return f.id === id; }), s = favs[i]; if (i < 0 || n === i) return; favs = favs.slice(); favs.splice(i, 1); favs.splice(n, 0, s); save('favs', favs); }
    sc.schuif = function (dx, dy) {
      var i = favs.findIndex(function (f) { return f.id === sc.pak; }), m = favs.length - 1, n = i + dx + dy * COLS;
      if (dy > 0 && n > m) n = Math.floor(i / COLS) < Math.floor(m / COLS) ? m : i; if (n < 0 || n > m) n = i; verzet(sc.pak, n); toon(sc.pak);
    };
    sc.terug = function () { if (sc.pak) { var p = sc.pak; sc.pak = null; toon(p); return true; } if (sc.sorteer) { sc.sorteer = false; toon(); return true; } };
    sc.draw = function () { kaart = {}; toon(); };
    if (!favs.length) { toon(); if (rows.indexOf(fr) < 0) fr = kop; paint(); } else toon(favs[0].id);
  }
  /* your own station: stream address and name */
  function eigenScherm(st) {
    var sc = scr, v = { url: st ? st.url : '', naam: st ? st.name : '' }, r;
    function invoer(k, hint, type) {
      var x = { h: 128, n: 1, i: 0, vast: 1, ok: function () { x.inp.focus(); }, build: function (d) {
        var e = x.inp = document.createElement('input'); e.className = 'invoer'; e.type = type; e.placeholder = hint; e.autocomplete = 'off'; e.spellcheck = false; e.setAttribute('autocapitalize', 'off'); e.value = v[k]; e.oninput = function () { v[k] = e.value; }; d.appendChild(e); return [e]; } }; return x;
    }
    function klaar() {
      var u = v.url.replace(/\s+/g, ''), kaal = !/^https?:\/\//i.test(u), m; if (kaal && /^[a-z]+:\/\//i.test(u)) u = ''; if (u && kaal) u = 'https://' + u;
      m = /^https?:\/\/(?:[^\/@]*@)?([\w.-]+\.[a-z\d-]{1,})(?::\d+)?(?:[\/?#].*)?$/i.exec(u); if (!m) { toast(_('Dit adres klopt niet. Controleer of je het helemaal hebt overgenomen.')); fr = r[1]; zone = 'body'; paint(); return; }
      var s = { id: st ? st.id : 'eigen-' + Date.now(), name: v.naam.trim() || m[1].replace(/^www\./, ''), url: u, url2: kaal ? u.replace('https:', 'http:') : '', favicon: '', hp: '', tags: '', cc: '', br: 0, codec: '', hls: /\.m3u8/i.test(u), eigen: 1 };
      function wissel(l) { return l.map(function (f) { return f.id === s.id ? s : f; }); }
      favs = isFav(s) ? wissel(favs) : favs.concat([s]); recent = wissel(recent); save('favs', favs); save('recent', recent); delete logoNo[s.id]; delete logoOk[s.id]; $('zijfav').k = ''; paintPlayer.k = ''; if (want) stop(); go('fav');
      var i = favs.findIndex(function (f) { return f.id === s.id; }); fr = rows[1 + Math.floor(i / COLS)]; fr.i = i % COLS; play(s, favs.slice()); paint();
    }
    r = [{ h: 190, n: 0, i: 0, kop: 1, build: function (d) { var k = el('kies'); k.style.top = '0'; k.appendChild(el('kt', _(st ? 'Eigen zender wijzigen' : 'Eigen zender toevoegen'))); k.appendChild(el('ks', _('Vul het streamadres in. Dat vind je vaak op de website van de zender.'))); d.appendChild(k); return []; } },
      invoer('url', _('Streamadres, bijvoorbeeld https://voorbeeld.nl/radio.mp3'), 'url'), invoer('naam', _('Naam van de zender'), 'text'),
      { h: 110, n: 2, i: 0, build: function (d) { var w = el('chips'); d.appendChild(w); return ['Bewaren en afspelen', 'Sluiten'].map(function (t) { var e = pill('', _(t)); w.appendChild(e); return e; }); }, ok: function (i) { if (i) go('fav'); else klaar(); } }];
    sc.run = function () { fr = r[Math.min(rows.indexOf(fr) + 1, 3)]; paint(); }; fr = r[1]; setRows(r);
  }
  function eigenPopup(s) {
    popup({ titel: s.name, sub: _('Eigen zender'), tekst: s.url, knoppen: [[_('Wijzigen'), function () { popDicht(); if (npOpen) showNow(false); go('eigen', s); }], [_('Verwijderen'), function () { popDicht(); toggleFav(s, true); }], [_('Sluiten'), popDicht]] });
  }
  function stijlScherm(eerste) {
    var sp = stijl === 'speler', b = sp ? 326 : 382, g = sp ? 28 : 32, r = [{ h: 170, n: 0, i: 0, kop: 1, build: function (d) {
      var k = el('kies'); k.style.top = '0'; k.appendChild(el('kt', _('Kies een stijl'))); k.appendChild(el('ks', _('Je kunt dit altijd wijzigen bij Instellingen.'))); d.appendChild(k); return []; } }];
    function kies(n) { save('stijl', n); zetStijl(n); memo = {}; bgK = ''; $('tabs').textContent = ''; $('zijfav').k = ''; [NP, BAR, PL].forEach(function (x) { if (x) x.hk = ''; }); if (npOpen) showNow(false); go(eerste ? 'home' : 'inst'); paintPlayer(); paint(); }
    for (var i = 0; i < STIJLEN.length; i += 4) (function (l) {
      r.push({ h: Math.round(b * .5625) + 178, n: l.length, i: 0, snel: 1, ok: function (j) { kies(l[j][0]); }, build: function (d) {
        return l.map(function (x, j) { var e = el('stk'), f = el('stb'); e.style.left = X0 + j * (b + g) + 'px'; e.style.width = b + 'px'; f.style.height = Math.round(b * .5625) + 'px'; f.style.backgroundImage = 'url(styles/' + PLAATJE[x[0]] + '.jpg)'; e.appendChild(f); e.appendChild(el('tn', _(x[1]))); e.appendChild(el('ts', _(x[2]))); d.appendChild(e); return e; }); } });
      var n = l.findIndex(function (x) { return x[0] === stijl; }); if (n >= 0) { fr = r[r.length - 1]; fr.i = n; }
    })(STIJLEN.slice(i, i + 4));
    setRows(r); paint();
  }
  function taalScherm() {
    var l = ['tv'].concat(Object.keys(TAALNAAM)), N = 3, r = [], nu = TAALNAAM[load('taal', '')] ? taal : 'tv';
    for (var i = 0; i < l.length; i += N) (function (d3) {
      r.push({ h: 112, n: d3.length, i: 0, snel: 1, build: function (d) { return d3.map(function (t, j) { var b = Math.floor((1920 - X0 - 148 - 2 * 24) / N), x = el('regel taalk'); x.style.left = X0 + j * (b + 24) + 'px'; x.style.width = b + 'px'; x.appendChild(el('rn', t === 'tv' ? _('Zelfde als tv') : TAALNAAM[t])); if (t === nu) x.appendChild(el('rw', '✓')); d.appendChild(x); return x; }); },
        ok: function (j) { var t = d3[j]; save('taal', t === 'tv' ? '' : t); zetTaal(t === 'tv' ? tvTaal() : t); go('inst', 4); } });
    })(l.slice(i, i + N));
    var n = l.indexOf(nu); fr = r[Math.floor(n / N)]; fr.i = n % N; setRows(r); paint();
  }
  function instellingen(start) {
    function regel(naam, waarde, doe) { var aan = waarde === true || waarde === false; return { h: 100, n: 1, i: 0, build: function (d) { var x = el('regel'); x.appendChild(el('rn', naam)); x.appendChild(el('rw', aan ? _(waarde ? 'Aan' : 'Uit') : waarde)); x.appendChild(el(aan ? 'schuif' + (waarde ? ' aan' : '') : 'pijl')); d.appendChild(x); return [x]; }, ok: doe }; }
    function bouw(i) {
      var r = [regel(_('Stijl'), _(STIJLEN.filter(function (x) { return x[0] === stijl; })[0][1]), function () { go('stijl'); }),
        regel(_('Kerstversiering'), kerst, function () { kerst = !kerst; save('kerst', kerst); feest(); bouw(1); }),
        regel(_('Scherm uit tijdens het luisteren'), uitNa ? _('na {x} min', uitNa) : _('Uit'), function () { uitNa = UITNA[(UITNA.indexOf(uitNa) + 1) % UITNA.length]; save('uitNa', uitNa); bouw(2); }),
        regel(_('Land voor Home'), cname(CC), function () { go('kies'); }),
        regel(_('Taal'), TAALNAAM[taal], function () { go('taal'); }),
        regel(_('QR-code bij nummers opent'), DIENSTEN[qrI][0], function () { qrI = (qrI + 1) % DIENSTEN.length; save('qr', qrI); bouw(5); }),
        regel(_('Albumhoezen tonen'), hoesAan, function () { hoesAan = !hoesAan; save('hoezen', hoesAan); if (!hoesAan) hoesUrl = ''; else if (nummer) zoekHoes(nummer); memo = {}; paintPlayer(); bouw(6); }),
        regel(_('Titels bij alle zenders later tonen'), laterAlle + ' s', function () { laterAlle = volgendeStap(laterAlle); save('titelAlle', laterAlle); bouw(7); }),
        regel(_('Technische gegevens op het speelscherm'), !!diagAan, function () { diagAan = !diagAan; save('diag', diagAan); bouw(8); }),
        regel(_('Lijst met gedraaide nummers wissen'), _('{x} nummers', gedraaid.length), function () { gedraaid = []; save('gedraaid', gedraaid); toast(_('De lijst is gewist. Bewaarde nummers blijven staan.')); bouw(9); }),
        regel(_('Toevoegen aan Homebrew Channel'), '', function () { homebrewMelding(); }),
        regel(_('Zoeken naar updates'), nieuwste ? _('Update beschikbaar') + ': ' + nieuwste.v : _('Versie {x}', VERSIE), function () { zoekUpdate(true); }),
        { h: 164, n: 0, i: 0, kop: 1, build: function (d) { d.appendChild(el('over', 'Nexora Radio, ' + _('Versie {x}', VERSIE) + ', ' + Math.round(window.innerWidth * (window.devicePixelRatio || 1)) + ' x ' + Math.round(window.innerHeight * (window.devicePixelRatio || 1)) + '\n' + _('Zenders: radio-browser.info') + '\n' + _('Albumhoezen: de zender zelf of Cover Art Archive'))); return []; } }];
      fr = r[i]; setRows(r); paint();
    }
    bouw(start || 0);
  }
  var lastQ = '', qT;
  function searchScreen() {
    var sc = scr, inp;
    var box = { h: 150, n: 1, i: 0, ok: function () { inp.focus(); }, build: function (d) {
      inp = document.createElement('input'); inp.id = 'q'; inp.className = 'invoer'; inp.type = 'text'; inp.placeholder = _('Zoek een zender in alle landen'); inp.autocomplete = 'off'; inp.spellcheck = false; inp.value = lastQ;
      inp.oninput = function () { clearTimeout(qT); qT = setTimeout(run, 600); }; d.appendChild(inp); return [inp]; } };
    function run() { if (sc !== scr) return; var v = inp ? inp.value.trim() : lastQ; lastQ = v;
      if (v.length < 2) { sc.more = null; sc.tok = {}; message(''); setRows([box]); return; }
      pager(sc, 'order=clickcount&reverse=true&name=' + encodeURIComponent(v), [box], true, _('Niets gevonden. Probeer een deel van de naam.')); }
    sc.run = run; fr = box; run(); if (inp) inp.focus();
  }

  /* ---------- player ---------- */
  var au = $('audio'), cur = load('cur', null), queue = [], want = false, watch, retryT, state = 'stil', npOpen = false, btnI = 1, NP = null, BAR = null, barI = 1;
  var SLEEP = [0, 15, 30, 60, 90], sleepI = 0, sleepEnd = 0;
  function btnDefs() {
    return [['prev', '', function () { step(-1); }], [want ? 'stop' : 'play', '', toggle], ['next', '', function () { step(1); }], ['fav', '', function () { toggleFav(cur); }, !!topZender() && isFav(topZender())],
      ['song', '', function () { if (want && nummer) nrPopup(huidig()); else toast(_('Van dit nummer is geen titel bekend')); }, !!(want && nummer && isBewaard(nummer))],
      ['sleep', sleepEnd ? Math.max(1, Math.ceil((sleepEnd - Date.now()) / 60000)) + ' min' : '', cycleSleep, !!sleepEnd], ['screen', '', schermUit]];
  }
  function paintPlayer() {
    var n = want ? nummer : null; if (scr.blok && scr.k === 'home') vulBlok(scr.blok);
    if (stijl === 'speler' && topZender()) { if (!BAR) { BAR = blok($('bar')); BAR.kn.forEach(function (e, i) { e.onclick = function () { doeKnop(i); }; }); BAR.hoes.onclick = function () { showNow(true); }; } vulBlok(BAR); }
    if (stijl === 'vinyl' && topZender()) { if (!PL) PL = blok($('plaat')); vulBlok(PL); $('plaat').classList.toggle('draait', want && state === 'speelt'); }
    if (scr.k === 'home' && !npOpen) rows.forEach(function (x) { if (x.schik && x.node) x.schik(); });
    if (!cur) return;
    $('mini').querySelector('b').textContent = cur.name;
    $('mini').querySelector('span').textContent = n && state === 'speelt' ? (n.a ? n.a + ' - ' : '') + n.t : { stil: _('Gestopt'), vullen: _('Buffer vullen…'), speelt: _('Live'), fout: _('Nu niet bereikbaar') }[state];
    if (paintPlayer.k !== cur.id) { paintPlayer.k = cur.id; art($('mini').firstChild, cur); }
    if (!NP) { NP = blok($('nBlok')); NP.kn.forEach(function (e, i) { e.onclick = function () { btnI = i; btnDefs()[i][2](); paintPlayer(); }; }); }
    vulBlok(NP); NP.kn.forEach(function (e, i) { e.classList.toggle('foc', i === btnI); });
  }
  function setState(s) { state = s; paintPlayer(); }
  function play(s, q) {
    if (want && cur && cur.id === s.id && !npOpen && state !== 'fout') { showNow(true); return; }
    cur = s; nieuw(); if (q) queue = q; want = true; save('cur', s);
    recent = [s].concat(recent.filter(function (r) { return r.id !== s.id; })).slice(0, 60); save('recent', recent);
    if (!s.eigen) api('url/' + s.id).catch(function () {}); start(); paint(true);
  }
  /* Three engines, tried in this order:
     'app': fetch and decode ourselves, play through Web Audio. Bypasses the TV's media player and reconnects while the buffer keeps playing.
     'mse': fetch ourselves, the TV decodes.   'tv': the TV's regular player (also for HLS).
     If no engine can play an address, the next address of the same station follows. */
  var VERSIE = '3.10.0', doel = 5, stalls = 0, vulT, speelSinds = 0, okT, motor = '', stroom = null, soft = null, run = 0;
  var adressen = [], ai = 0, mi = 0, altGehad = false, t0log = 0, logs = [], volume = 1;
  function log(t) { logs.push(((Date.now() - t0log) / 1000).toFixed(1) + 's ' + t); if (logs.length > 60) logs.shift(); }
  function bufSec() { if (soft) return soft.sec(); try { var b = au.buffered; return b.length ? Math.max(0, b.end(b.length - 1) - au.currentTime) : 0; } catch (e) { return 0; } }
  function rust(aan) { rustig = aan; if (!aan) { imgPump(); pump(); } }
  function setVol(v) { volume = v; au.volume = v; if (soft) soft.vol(v); }
  function adresLijst(s) {
    var l = []; [s.url, s.url2].forEach(function (u) {
      if (!u) return; var m = /^https?:\/\/[^\/]*live\.streamtheworld\.com(?::\d+)?\/([\w-]+?)(?:_SC)?(\.mp3|\.aac)?(?:[?#].*)?$/i.exec(u);
      if (m) l.push('https://playerservices.streamtheworld.com/api/livestream-redirect/' + m[1] + (m[2] || '.mp3')); /* fixed nodes expire */
      l.push(u);
    });
    return l.filter(function (x, i) { return l.indexOf(x) === i; });
  }
  var kanApp = !!(window.WebAssembly && window.AudioContext && AudioContext.prototype.suspend); /* webOS 5 and newer */
  function spelers(u) {
    if (cur.hls || /\.m3u8/i.test(u) || /ogg|opus|flac/i.test(cur.codec)) return ['tv'];
    return kanApp ? window.MediaSource ? ['app', 'mse', 'tv'] : ['app', 'tv'] : window.MediaSource ? ['tv', 'mse'] : ['tv'];
  }
  function nieuw() { titel = eindAdres = planK = ''; plan = []; nummer = null; hoesUrl = ''; vraagMis = 0; clearTimeout(vraagT); adressen = adresLijst(cur); ai = mi = 0; altGehad = false; stalls = 0; logs = []; t0log = Date.now(); doel = cur && load('buffers', {})[cur.id] || 5; setVol(1); }
  function speeltNu() {
    if (!want || state === 'speelt') return; clearTimeout(watch); speelSinds = speelSinds || Date.now(); setState('speelt'); log(motor + ' playing'); clearTimeout(vraagT); vraagT = setTimeout(vraagNummer, 2500);
    clearTimeout(okT); okT = setTimeout(function () { rust(false); }, 3000);
  }
  function opruimen() {
    run++; clearTimeout(watch); clearTimeout(okT); clearTimeout(retryT); clearInterval(vulT); speelSinds = 0;
    if (stroom) { stroom.abort(); stroom = null; } if (soft) { soft.stop(); soft = null; }
    au.pause(); if (au.getAttribute('src')) { au.removeAttribute('src'); au.load(); }
  }
  function start() {
    opruimen(); var url = adressen[ai]; motor = spelers(url)[mi]; log('start ' + motor + ' ' + url.replace(/^https?:\/\//, '').slice(0, 60)); rust(true); setState('vullen');
    if (motor === 'app') return softStart(url);
    var mijn = run; retryT = setTimeout(function () { if (mijn !== run || !want) return; au.preload = 'auto'; if (motor === 'mse') mseStart(url); else { au.src = url; au.load(); } vul(); }, 400);
  }
  function fail(waarom) {
    if (!want) return; log(motor + ' error: ' + (waarom || '?')); var lang = speelSinds && Date.now() - speelSinds > 30000, m = motor; opruimen();
    if (!lang) {
      mi++; var l = spelers(adressen[ai]); if (m === 'app' && /^net/.test(waarom) && l[mi] === 'mse') mi++;
      if (mi >= l.length) { mi = 0; ai++; }
    }
    if (ai < adressen.length) { setState('vullen'); retryT = setTimeout(function () { if (want) start(); }, 500); return; }
    if (!altGehad && !cur.eigen) {
      altGehad = true; setState('vullen'); var mijn = run, s = cur, word = s.name.replace(/\(.*?\)|\[.*?\]/g, '').split(/\s[-|]\s/)[0].trim();
      api('stations/search?hidebroken=true&limit=30&order=clickcount&reverse=true&countrycode=' + s.cc + '&name=' + encodeURIComponent(word)).then(function (r) { return r; }, function () { return []; }).then(function (r) {
        if (mijn !== run || !want) return;
        r.filter(function (x) { return norm(x.name || '') === norm(s.name) && !x.hls; }).slice(0, 5).forEach(function (x) { adresLijst({ url: x.url_resolved, url2: x.url }).forEach(function (u) { if (adressen.indexOf(u) < 0 && adressen.length < 9) adressen.push(u); }); });
        log('other addresses: ' + (adressen.length - ai)); if (ai < adressen.length) start(); else opgeven();
      }); return;
    }
    opgeven();
  }
  function opgeven() { stop(); setState('fout'); toast(_('{x} is nu niet bereikbaar', cur.name)); }
  /* never wait long: at most 8 seconds. The station starts with the larger buffer next time */
  function hapering() { stalls++; doel = Math.min(8, doel + 1); log(motor + ' buffer empty'); if (cur) { var b = load('buffers', {}), k = Object.keys(b); if (k.length > 80) delete b[k[0]]; b[cur.id] = doel; save('buffers', b); } }

  function soort(ct) {
    if (/mpegurl|scpls|ogg|html|flac/.test(ct)) throw new Error('type ' + ct);
    return /aac/.test(ct) || !/mpeg|mp3/.test(ct) && /aac/i.test(cur.codec) ? 'aac' : 'mp3';
  }
  function plak(q, n) { var a = new Uint8Array(n), o = 0; q.forEach(function (c) { a.set(c, o); o += c.length; }); return a; }

  /* Fetching. On the TV through our own service (webOS 26 cuts off streams in the browser after 32 KB), otherwise through fetch.
     cb.kop(type text), cb.data(Uint8Array), cb.klaar(reason) */
  var sidT = Date.now() % 1e9, dienstMis = 0, bron = '', titel = '', bruggen = [];
  function dienst(m, p, ok, mis, ms) {
    var b, t, af = false; function einde() { af = true; clearTimeout(t); var i = bruggen.indexOf(b); if (i >= 0) bruggen.splice(i, 1); }
    try {
      b = new PalmServiceBridge(); bruggen.push(b); t = setTimeout(function () { if (!af) { einde(); mis('no reply'); } }, ms || 8000);
      b.onservicecallback = function (x) { if (af) return; einde(); try { x = JSON.parse(x); } catch (e) { return mis('reply'); } if (x.returnValue === false) mis(x.errorText || 'error'); else ok(x); };
      b.call('luna://com.nexora.radio.service/' + m, JSON.stringify(p));
    } catch (e) { if (!af) { einde(); mis(e.message); } }
  }
  function haal(url, cb) { return window.PalmServiceBridge && dienstMis < 3 ? haalDienst(url, cb) : haalFetch(url, cb); }
  function haalDienst(url, cb) {
    var sid = ++sidT, dood = false, kop = false, vervang = null; bron = 'service';
    function lees() {
      if (dood) return;
      dienst('lees', { sid: sid }, function (x) {
        if (dood) return; if (x.adres) eindAdres = x.adres; if (x.titel && x.titel !== titel) { titel = x.titel; planNummer(titel, '', x.beeld, x.voor || 0); }
        if (x.type && !kop) { kop = true; cb.kop(x.type === 'unknown' ? '' : x.type); if (dood) return; }
        if (x.data) { var s = atob(x.data), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); cb.data(a); if (dood) return; }
        if (x.einde) { dood = true; return cb.klaar(x.fout || 'ended'); }
        setTimeout(lees, x.data ? 120 : 250);
      }, function (w) { if (!dood) { dood = true; cb.klaar('service ' + w); } });
    }
    dienst('open', { sid: sid, url: url }, function (x) { dienstMis = 0; if (x.node && !haal.node) { haal.node = x.node; log('service ok, node ' + x.node); } lees(); },
      function (w) { if (dood) return; dienstMis++; log('service: ' + w); vervang = haalFetch(url, cb); });
    return { abort: function () { if (dood && !vervang) return; dood = true; if (vervang) vervang.abort(); else dienst('stop', { sid: sid }, function () {}, function () {}); } };
  }
  function haalFetch(url, cb) {
    var ab = new AbortController(), af = false; bron = 'browser'; function klaar(w) { if (!af) { af = true; cb.klaar(w); } }
    fetch(url, { signal: ab.signal, referrerPolicy: 'no-referrer', cache: 'no-store' }).then(function (res) {
      if (af) return; if (!res.ok || !res.body) return klaar('http ' + res.status); cb.kop((res.headers.get('content-type') || '').toLowerCase()); if (af) return;
      var rd = res.body.getReader();
      (function lees() { rd.read().then(function (x) { if (af) return; if (x.done) return klaar('ended'); cb.data(x.value); lees(); }, function () { klaar('lost'); }); })();
    }, function (e) { klaar(e.message || 'none'); });
    return { abort: function () { af = true; ab.abort(); } };
  }

  /* Which song is playing? 1) from the stream itself 2) otherwise ask the station's server */
  /* Album cover for the song: 1) the picture the station sends along 2) Cover Art Archive, found through MusicBrainz.
     MusicBrainz asks for at most one request per second and a user agent with contact details; only our own service can send that. */
  var hoesUrl = '', hoesC = load('hoesC', {}), hoesBezig = {}, beeldVan = {}, mbTijd = 0;
  function nk(n) { return (n.a + '|' + n.t).toLowerCase(); }
  function nodig(n) { var k = nk(n); return want && hoesAan && (!!nummer && nk(nummer) === k || plan.some(function (x) { return x.n && nk(x.n) === k; })); }
  function beurt(f) { var w = Math.max(0, mbTijd + 1500 - Date.now()); mbTijd = Date.now() + w; setTimeout(f, w); }
  /* picture address in the station's own data: a plain address, or a parameter such as cover= or amgArtworkURL= */
  function beeldUit(b, t) {
    var m = /(?:amgArtworkURL|artworkURL|imageURL)="(https?:[^"]+)"/i.exec(t || '') || /(?:^|[?&;])(?:picture|cover|image|img|artwork|albumart|art|pic)\w*=(https?[^&;']+)/i.exec(b || ''), u = m ? m[1] : /^https?:\/\/[^\/]+\/./i.test(b || '') ? b : '';
    try { if (/^https?%3a/i.test(u)) u = decodeURIComponent(u); } catch (e) {} return /logo|favicon/i.test(u) ? '' : u;
  }
  /* No cover anywhere: draw one in the app's own style, with the artist and the title. The same artist always gets the same colors. */
  var eigenC = {}, eigenL = [];
  function eigenHoes(n) {
    if (!n || !n.a || !n.t) return ''; var k = nk(n); if (eigenC[k] != null) return eigenC[k];
    var c = document.createElement('canvas'), x = c.getContext('2d'), W = 800, h = hue(n.a.toLowerCase()), z = hue(k + 'x'), i, g; c.width = c.height = W; if (!x) return '';
    function kl(a, s, l, o) { return 'hsla(' + (a + 360) % 360 + ',' + s + '%,' + l + '%,' + o + ')'; }
    function rn() { z = (z * 137 + 71) % 1009; return z / 1009; }
    g = x.createLinearGradient(0, 0, W, W); g.addColorStop(0, kl(h, 62, 34, 1)); g.addColorStop(1, kl(h + 48, 58, 15, 1)); x.fillStyle = g; x.fillRect(0, 0, W, W);
    for (i = 0; i < 4; i++) { var px = rn() * W, py = rn() * W * .7, r = 260 + rn() * 300; g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, kl(h + [0, 38, -42, 75][i], 85, 62, .75)); g.addColorStop(1, kl(h + [0, 38, -42, 75][i], 85, 55, 0)); x.fillStyle = g; x.fillRect(0, 0, W, W); }
    x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.15)'; for (i = 0; i < 8; i++) { x.beginPath(); x.arc(W / 2, W / 2, 96 + i * 58, 0, 7); x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,.26)'; x.fillRect(0, 0, W, W); var M = 600;
    function regels(t, w, px, max) { /* break into lines; smaller when it doesn't fit */
      for (;; px -= 4) {
        x.font = w + ' ' + px + 'px Figtree, "LG Smart UI", sans-serif'; var l = [], r = ''; t.split(' ').forEach(function (y) { var q = r ? r + ' ' + y : y; if (!r || x.measureText(q).width <= M) r = q; else { l.push(r); r = y; } }); l.push(r);
        if (l.length <= max && l.every(function (y) { return x.measureText(y).width <= M; }) || px <= 34) return { l: l.slice(0, max).map(function (y) { while (y.length > 1 && x.measureText(y).width > M) y = y.slice(0, -1); return y; }), px: px, f: x.font };
      }
    }
    var a = regels(n.a, 800, 92, 2), t = regels(n.t.replace(/\s*[\(\[].*?[\)\]]/g, '') || n.t, 600, 48, 3), y = W / 2 - 46; x.textBaseline = 'alphabetic'; x.textAlign = 'center';
    x.fillStyle = '#fff'; x.font = a.f; a.l.slice().reverse().forEach(function (q) { x.fillText(q, W / 2, y); y -= a.px * 1.04; });
    y = W / 2 + 46 + t.px * .8; x.fillStyle = 'rgba(255,255,255,.86)'; x.font = t.f; t.l.forEach(function (q) { x.fillText(q, W / 2, y); y += t.px * 1.2; });
    var u = ''; try { u = c.toDataURL('image/jpeg', .88); } catch (e) {} eigenC[k] = u; eigenL.push(k); if (eigenL.length > 60) delete eigenC[eigenL.shift()]; return u;
  }
  function zoekHoes(n, beeld) {
    var k = nk(n), id = cur && cur.id, hier = !!nummer && nk(nummer) === k;
    function zet(u, vast) {
      hoesC[k] = u; delete hoesBezig[k]; if (u) hoesBij(n, u); var v = u || eigenHoes(n); if (nummer && nk(nummer) === k && hoesAan && hoesUrl !== v) { hoesUrl = v; paintPlayer(); }
      if (vast) { var o = {}, l = Object.keys(hoesC).filter(function (x) { return /coverartarchive/.test(hoesC[x]); }).slice(-300); l.forEach(function (x) { o[x] = hoesC[x]; }); save('hoesC', o); }
    }
    if (hier) { if (!hoesAan) { hoesUrl = ''; return; } } if (!hoesAan) return;
    if (hoesC[k] != null) { if (hier) hoesInfo = hoesC[k] ? 'known' : 'no cover found, own design'; return zet(hoesC[k]); }
    if (hier && hoesUrl) { hoesUrl = ''; paintPlayer(); }
    if (hoesBezig[k]) return; hoesBezig[k] = 1;
    /* stopped or no connection: own cover for now, and search again the next time */
    function later() { delete hoesBezig[k]; if (nummer && nk(nummer) === k && hoesAan && !hoesUrl) { hoesUrl = eigenHoes(n); if (hoesUrl) paintPlayer(); } }
    function archief() { if (!nodig(n)) { delete hoesBezig[k]; return; } vraagArchief(n, zet, later); }
    /* the same picture for every song is the station's logo, not a cover */
    var bk = id + '|' + beeld, vast = beeldVan[bk] && beeldVan[bk] !== k; if (beeld && !vast) { beeldVan[bk] = k; tryImgNow(beeld, 150).then(function () { hoesInfo = 'station'; zet(beeld); }, archief); } else archief();
  }
  /* text from MusicBrainz: through our own service, otherwise through the browser; two more tries when it is busy */
  var hoesInfo = '';
  function vraagMB(q, ok, mis, keer) {
    var url = 'https://musicbrainz.org/ws/2/recording?fmt=json&limit=25&query=' + encodeURIComponent(q);
    function goed(x) { var l; try { l = JSON.parse(x).recordings || []; } catch (e) { return fout('reply'); } ok(l); }
    function fout(w) { hoesInfo = 'MusicBrainz: ' + w; if ((keer || 0) < 2) setTimeout(function () { beurt(function () { vraagMB(q, ok, mis, (keer || 0) + 1); }); }, 2500); else mis(); }
    function zelf(w) { var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 15000); fetch(url, { signal: c.signal }).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.text(); }).then(function (x) { clearTimeout(t); goed(x); }).catch(function (e) { clearTimeout(t); fout(w || e.message || 'error'); }); }
    if (window.PalmServiceBridge) dienst('tekst', { url: url, ms: 15000 }, function (x) { goed(x.tekst || ''); }, function (w) { if (/^http 5/.test(w)) fout(w); else setTimeout(function () { zelf(w); }, 1500); }, 18000); else zelf();
  }
  function vraagArchief(n, zet, los) {
    function schoon(x) { return x.replace(/[+\-!(){}\[\]^"~*?:\\\/&|]/g, ' ').replace(/\s+/g, ' ').trim(); }
    function kort(x) { return schoon(x.replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/\s-\s.*$/, '').replace(/\s(?:feat\.?|ft\.?|featuring)\s.*$/i, '')) || schoon(x); }
    function eerst(x) { return schoon(x.split(/\s(?:feat\.?|ft\.?|featuring|x|&|\+|vs\.?|with|and|en|und|et|y|e)\s|,|;|\s\/\s/i)[0]) || schoon(x); }
    function kaal(x) { return x.replace(/^\s*(?:\d{1,3}[.)]\s+|(?:nu|now playing|now|on air|playing|current song)\s*:\s*)/i, '').replace(/\s+(?:\(?(?:official (?:music )?video|radio (?:edit|mix|version)|single (?:edit|version)|album version|extended(?: mix| version)?|(?:\d{4} )?remaster(?:ed)?(?: \d{4})?|explicit|clean)\)?)\s*$/i, ''); }
    var P = [], gezien = {}, gaf = false, netMis = false;
    function q(a, t, los) { return los ? 'artist:(' + a + ') AND recording:(' + t + ')' : 'artist:"' + a + '" AND recording:"' + t + '"'; }
    function bij(a, t, los, om) { if (norm(a) && norm(t)) { var v = q(a, t, los); if (!P.some(function (p) { return p[2] === v; })) P.push([a, t, v, om]); } }
    if (n.a) {
      var t = kort(kaal(n.t)), a = eerst(kaal(n.a)), heel = schoon(kaal(n.a));
      bij(a, t); bij(heel, t); bij(a.toLowerCase(), t.toLowerCase(), true); bij(eerst(n.t), kort(n.a), false, 1); /* some stations send the title first */
      var d = kort(kaal(n.t).split(/\s*[\/|]\s*|\s+-\s+/)[0]); bij(a, d); /* something else after the title */
    } else { /* one text without a clear split: only a pair that MusicBrainz confirms counts */
      [/\s*:\s+/, /\s+[\/|]\s+/, /\s+by\s+/i, /\s*-\s*/].forEach(function (r) { var m = r.exec(n.t); if (!m || !m.index) return; var x = kaal(n.t.slice(0, m.index)), y = kaal(n.t.slice(m.index + m[0].length)); if (/by/i.test(m[0])) { var w = x; x = y; y = w; } bij(eerst(x), kort(y)); bij(eerst(y), kort(x)); }); P = P.slice(0, 4);
    }
    if (!P.length) { hoesInfo = n.a ? 'no cover found, own design' : 'no artist'; return zet(''); }
    function gelijk(x, y) { return x === y || x.length > 2 && y.length > 2 && (x.indexOf(y) >= 0 || y.indexOf(x) >= 0); }
    (function poging(i) {
      if (!nodig(n)) return los(); if (i >= P.length) { if (netMis) return los(); hoesInfo = n.a ? 'no cover found, own design' : 'no cover found'; return zet(''); } if (P[i][3] && gaf) return poging(i + 1);
      var na = norm(P[i][0]), nt = norm(P[i][1]); hoesInfo = 'searching ' + (i + 1);
      beurt(function () { vraagMB(P[i][2], function (l) {
        var g = {}, c = [];
        l.forEach(function (o) {
          var b = norm((o['artist-credit'] || []).map(function (y) { return y.name || ''; }).join(' ')), qt = norm(o.title || ''); if (!gelijk(b, na) || !gelijk(qt, nt)) return; gaf = true;
          (o.releases || []).forEach(function (y) { var h = y['release-group'] || {}; if (!h.id) return; var d = y.date || '9999', w = ((h['secondary-types'] || []).length ? 2 : h['primary-type'] === 'Album' || h['primary-type'] === 'Single' ? 0 : 1) + (y.status && y.status !== 'Official' ? 3 : 0);
            if (!g[h.id]) c.push(g[h.id] = { id: h.id, w: w, d: d }); else { if (d < g[h.id].d) g[h.id].d = d; if (w < g[h.id].w) g[h.id].w = w; } });
        });
        c = c.filter(function (z) { return !gezien[z.id]; }).sort(function (p, q) { return p.w - q.w || (p.d < q.d ? -1 : p.d > q.d ? 1 : 0); }).slice(0, 12);
        (function volgende(j) {
          if (!nodig(n)) return los(); if (j >= c.length) return poging(i + 1);
          gezien[c[j].id] = 1; hoesInfo = 'loading ' + (j + 1) + '/' + c.length; var begin = Date.now(), u = 'https://coverartarchive.org/release-group/' + c[j].id + '/front-500';
          tryImgNow(u, 90, 25000).then(function () { hoesInfo = 'Cover Art Archive'; zet(u, true); }, function () { if (Date.now() - begin > 20000) netMis = true; volgende(j + 1); });
        })(0);
      }, los); });
    })(0);
  }
  var nummer = null, eindAdres = '', vraagT, vraagMis = 0;
  /* A title arrives together with sound that is still in the buffer. Show it when that sound is heard.
     Engine 'app' knows the exact moment; the others estimate it. Many stations send titles too early themselves: extra() is the wait the user chose for that. */
  var plan = [], planK = '', laterAlle = load('titelAlle', 0), laterZ = load('titelZender', {});
  function extra() { var x = cur && laterZ[cur.id]; return x == null ? laterAlle : x; }
  function volgendeStap(x) { return x >= 40 ? 0 : x + 5; }
  function planNummer(t, a, beeld, voor) {
    var k = t + '|' + (a || ''), eerste = !planK; if (k === planK) return !!t; planK = k; if (eerste && !nummer && !plan.length) return zetNummer(t, a, beeld);
    var n = ontleed(t, a), p = { s: null, t: t, a: a, b: beeld, n: n }; plan.push(p); if (n) zoekHoes(n, beeldUit(beeld, t)); /* look for the cover early */
    if (soft) soft.merk(voor || 0, function () { p.s = extra(); }); else p.s = Math.max(bufSec(), motor === 'tv' ? cur.hls ? 15 : 5 : 0) + extra(); return !!t;
  }
  setInterval(function () {
    if (!want || !plan.length || state !== 'speelt') return; var n = null; plan.forEach(function (x) { if (x.s != null) x.s -= .1; });
    while (plan.length && plan[0].s != null && plan[0].s <= 0) n = plan.shift(); if (n) zetNummer(n.t, n.a, n.b);
  }, 100);
  /* some stations send titles in an old character set: "Ïåñíÿ" must be "Песня" */
  var OUD = null;
  function letters(t) {
    if (!t || !/[\u0080-\u00ff]/.test(t) || /[\u0370-\u04ff]/.test(t) || !window.TextDecoder) return t;
    try {
      if (!OUD) { OUD = {}; for (var i = 128; i < 256; i++) { OUD[String.fromCharCode(i)] = i; } for (i = 128; i < 160; i++) OUD[new TextDecoder('windows-1252').decode(new Uint8Array([i]))] = i; }
      var b = [], j, c; for (j = 0; j < t.length; j++) { c = t.charCodeAt(j) < 128 ? t.charCodeAt(j) : OUD[t[j]]; if (c == null) return t; b.push(c); } b = new Uint8Array(b);
      try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) {} /* UTF-8 that was read as something else */
      var cc = cur ? cur.cc : ''; if (cc === 'TR') return /[\u00fd\u00fe\u00f0\u00dd\u00de\u00d0]/.test(t) ? new TextDecoder('windows-1254').decode(b) : t;
      if (/(^|[^A-Za-z\u00c0-\u00ff\u00a8\u00b8])[\u00c0-\u00ff\u00a8\u00b8]{3,}(?![A-Za-z\u00c0-\u00ff\u00a8\u00b8])/.test(t)) return new TextDecoder(cc === 'GR' || cc === 'CY' ? 'windows-1253' : 'windows-1251').decode(b);
    } catch (e) {}
    return t;
  }
  function ontleed(t, a) {
    t = letters(t);
    t = String(t || '').replace(/\s+/g, ' ').trim(); var m = /^(.*?)\s*-?\s*text="([^"]*)"/.exec(t); if (m) { a = m[1]; t = m[2]; }
    if (!a) { t = t.replace(/_+/g, ' ').replace(/\s+/g, ' '); if (/&\w+;|&#\d+;/.test(t)) t = ont(t); var i = /\s[-\u2013\u2014~]\s/.exec(t) || /\s[-\u2013\u2014]+|[-\u2013\u2014]+\s|\s*[\u2013\u2014]\s*/.exec(t); if (i && i.index > 0) { a = t.slice(0, i.index); t = t.slice(i.index + i[0].length); } }
    a = String(a || '').trim(); t = t.replace(/^[-\s]+|[-\s]+$/g, '');
    return !t || /^(unknown|n\/a|untitled|advert|reclame|spotblock)/i.test(t) || norm(t) === norm(cur.name) && !a || /^https?:/.test(t) ? null : { t: t, a: a };
  }
  function zetNummer(t, a, beeld) {
    var n = ontleed(t, a);
    if (JSON.stringify(n) === JSON.stringify(nummer)) return !!n; nummer = n; if (n) { gehoord(n); zoekHoes(n, beeldUit(beeld, t)); } else hoesUrl = ''; paintPlayer(); return !!n;
  }
  function tekst(url, ok, mis) {
    function zelf() { var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 8000); fetch(url, { signal: c.signal, cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (x) { clearTimeout(t); ok(x); }).catch(function () { mis(); }); }
    if (window.PalmServiceBridge && dienstMis < 3) dienst('tekst', { url: url }, function (x) { ok(x.tekst || ''); }, function (w) { if (/no reply|not|unknown/i.test(w)) zelf(); else mis(); }); else zelf();
  }
  function ont(t) { var d = document.createElement('textarea'); d.innerHTML = t; return d.value; }
  function vraagNummer() {
    clearTimeout(vraagT); var id = cur && cur.id, b = [], u = adressen[ai] || '', e = eindAdres || u;
    if (!want || titel || vraagMis > 2) return;
    var tr = null; [u, e, cur.url, cur.url2].some(function (x) { tr = /streamtheworld\.com(?::\d+)?\/(?:api\/livestream-redirect\/)?([\w-]+?)(?:_SC)?(?:\.(?:mp3|aac|m3u8|pls))?(?:[?#]|$)/i.exec(x || ''); return tr; });
    if (tr) [tr[1], tr[1].replace(/_?AAC$/i, '')].filter(function (x, i, a) { return a.indexOf(x) === i; }).forEach(function (mnt) {
      b.push(['https://np.tritondigital.com/public/nowplaying?mountName=' + mnt + '&numberToFetch=1&eventType=track', function (x) {
        function v(n) { var m = new RegExp('name="' + n + '"[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</property>').exec(x); return m ? ont(m[1]) : ''; }
        var st = +v('cue_time_start'), t = v('cue_title'); return t && (!st || Date.now() - st < 900000) ? planNummer(t, v('track_artist_name'), v('track_cover_url')) : (t && planNummer(''), !!t); }]);
    });
    else { var h = /^(https?:\/\/[^\/]+)(\/[^?#]*)?/.exec(e); if (h) {
      b.push([h[1] + '/status-json.xsl', function (x) { var j = JSON.parse(x).icestats.source, l = [].concat(j || []), s = l.filter(function (q) { return q.listenurl && h[2] && q.listenurl.slice(-h[2].length) === h[2]; })[0] || (l.length === 1 ? l[0] : null); return !!s && planNummer(s.title || s.yp_currently_playing || '', s.artist); }]);
      b.push([h[1] + '/currentsong?sid=1', function (x) { return x.length < 250 && !/[<{]/.test(x) && planNummer(x); }]); } }
    (function volgende(i) {
      function geldig() { return want && cur && cur.id === id && !titel; }
      if (!geldig()) return; if (i >= b.length) { vraagMis++; vraagT = setTimeout(vraagNummer, 20000); return; }
      tekst(b[i][0], function (x) { if (!geldig()) return; var ok = false; try { ok = b[i][1](x); } catch (q) {} if (ok) { vraagMis = 0; vraagT = setTimeout(vraagNummer, 12000); } else volgende(i + 1); }, function () { volgende(i + 1); });
    })(0);
  }

  /* engine 'app' */
  function softStart(url) {
    var mijn = run, ctx = null, gain, nextT = 0, q = [], qn = 0, kind = '', dec = null, decOk = false, bezig = false, bps = (cur.br > 0 && cur.br < 400 ? cur.br : 128) * 125;
    var loopt = false, vulSinds = Date.now(), mis = 0, totaal = 0, laatst = Date.now(), verbT, ab, merken = [], pcm = [], pcmN = 0, resumeT = 0, resumeC = 0, frames = [], over = [], kreeg = 0, stilMax = 0, vroegT = 0, oud = [], oudN = 0, naad = null;
    function leeft() { return mijn === run && want; }
    function vooruit() { return ctx ? Math.max(0, nextT - ctx.currentTime) : 0; }
    function maakCtx(sr) {
      if (ctx) return; var AC = window.AudioContext || window.webkitAudioContext;
      try { ctx = new AC({ sampleRate: sr, latencyHint: 'playback' }); } catch (e) { ctx = new AC(); }
      ctx.suspend(); gain = ctx.createGain(); gain.gain.value = volume; gain.connect(ctx.destination); nextT = ctx.currentTime + .05;
    }
    function plan(chs, n, sr) {
      if (!n) return; var b = ctx.createBuffer(chs.length, n, sr); chs.forEach(function (c, i) { b.copyToChannel(c, i); });
      var s = ctx.createBufferSource(); s.buffer = b; s.connect(gain); if (nextT < ctx.currentTime) nextT = ctx.currentTime + .03; s.start(nextT); nextT += n / sr;
    }
    /* titles wait at their place in the stream: p = byte number, t = moment on the audio clock */
    function markeer(eind, lengte, van, tot) { merken.forEach(function (m) { if (m.t == null && m.p < eind) m.t = van + (tot - van) * Math.max(0, Math.min(1, (m.p - eind + lengte) / lengte)); }); }
    function frameN() { return frames.reduce(function (n, f) { return n + f.length; }, 0); }
    function neem(d) { if (!d.length) return; totaal += d.length; q.push(d); qn += d.length; oud.push(d); oudN += d.length; while (oudN - oud[0].length > 1200000) oudN -= oud.shift().length; }
    /* After a new connection most stations send their last seconds again. Find the place where we were and go on from there,
       so nothing is heard twice. The bytes of a broadcast are the same for every listener. */
    function zoekIn(H, K, o) {
      var i, n = {}, v = 0; for (i = 0; i < 256; i++) if (!n[K[o + i]]) { n[K[o + i]] = 1; v++; } if (v < 60) return -1; /* silence looks the same everywhere */
      for (var h = H.indexOf(K[o]); h >= 0 && h + 256 <= H.length; h = H.indexOf(K[o], h + 1)) { for (i = 1; i < 256 && H[h + i] === K[o + i]; i++); if (i === 256) return h; } return -1;
    }
    function las(dwing) {
      var z = naad; if (!z || !z.n) { if (dwing) naad = null; return; } var a = plak(z.l, z.n); z.l = [a];
      if (z.skip == null) { z.H = z.H || plak(oud, oudN); for (; z.o + 256 <= a.length && z.o < 65536; z.o += 1024) { var h = zoekIn(z.H, a, z.o); if (h >= 0) { z.skip = z.o + z.H.length - h; break; } } }
      if (z.skip != null ? a.length < z.skip && !dwing : !dwing && z.o < 65536 && Date.now() - z.t < 1500) return;
      var weg = Math.min(a.length, z.skip || 0); naad = null; merken.forEach(function (m) { if (m.z === z) m.p = Math.max(totaal, m.p - weg); });
      log(bron + (z.skip == null ? ': no overlap' : ': skipped ' + Math.round(weg / bps * 10) / 10 + ' s already played')); neem(a.subarray(weg));
    }
    function verbind() {
      if (!leeft()) return; var ik; kreeg = 0; laatst = Date.now(); naad = totaal ? { l: [], n: 0, o: 0, t: 0, skip: null } : null;
      function klaar(w) {
        if (!leeft() || ik !== ab) return; ab = stroom = null; las(true); log(bron + ': ' + w + ' after ' + Math.round(kreeg / 1024) + ' KB');
        if (kreeg > 8000) mis = 0; else mis++;
        if (!totaal && mis > 1 || mis > 5) return fail('net ' + w);
        (function wacht() { if (!leeft()) return; if (soft.sec() > 20) { verbT = setTimeout(wacht, 500); return; } verbT = setTimeout(verbind, mis ? Math.min(4000, 300 * Math.pow(2, mis)) : 50); })();
      }
      ab = stroom = ik = haal(totaal && !mis && eindAdres ? eindAdres : url, { /* first back to the same server */
        kop: function (ct) { if (!leeft() || ik !== ab) return; try { kind = soort(ct); } catch (e) { fail(e.message); } },
        data: function (d) {
          if (!leeft() || ik !== ab) return; var nu = Date.now(); if (kreeg > 8000) { stilMax = Math.max(stilMax, nu - laatst); mis = 0; } laatst = nu; kreeg += d.length;
          if (!naad) return neem(d); naad.t = naad.t || nu; naad.l.push(d); naad.n += d.length; las();
        },
        klaar: klaar });
    }
    function mp3() {
      if (!dec) { var M = window['mpg123-decoder']; if (!M) return fail('decoder'); dec = new M.MPEGDecoder({ enableGapless: false }); dec.ready.then(function () { decOk = true; }, function () { if (leeft()) fail('decoder'); }); }
      if (!decOk) return;
      for (var n = 0; n < 4 && vooruit() < 12 && qn > 2048; n++) {
        var all = plak(q, qn), deel = all.subarray(0, 12288), r; q = all.length > 12288 ? [all.subarray(12288)] : []; qn = all.length - deel.length;
        r = dec.decode(deel); if (!r.samplesDecoded) { if (ctx) markeer(totaal - qn, deel.length, nextT, nextT); continue; } maakCtx(r.sampleRate);
        plan(r.channelData.slice(0, 2), r.samplesDecoded, r.sampleRate); markeer(totaal - qn, deel.length, nextT - r.samplesDecoded / r.sampleRate, nextT);
      }
      if (totaal > 200000 && !ctx) fail('cannot decode');
    }
    function aac() { /* ADTS frames in overlapping pieces, so the seams can't be heard */
      if (qn) { var a = plak(q.concat(), qn), i = 0; q = []; qn = 0;
        while (i + 7 < a.length) {
          if (a[i] !== 255 || (a[i + 1] & 246) !== 240) { i++; continue; }
          var L = (a[i + 3] & 3) << 11 | a[i + 4] << 3 | a[i + 5] >> 5; if (L < 8) { i++; continue; } if (i + L > a.length) break;
          if (!ctx) { var sr = [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000][a[i + 2] >> 2 & 15] || 44100; maakCtx(sr <= 24000 ? sr * 2 : sr); }
          frames.push(a.slice(i, i + L)); i += L;
        }
        if (i < a.length) { q = [a.slice(i)]; qn = q[0].length; } }
      if (bezig || !ctx || frames.length < 40 || vooruit() > 12) return;
      var nu = frames.splice(0, 40), al = over.concat(nu), skip = over.length, n = 0; over = nu.slice(-6); al.forEach(function (f) { n += f.length; }); bezig = true; var eind = totaal - qn - frameN(), lang = nu.reduce(function (x, f) { return x + f.length; }, 0);
      ctx.decodeAudioData(plak(al, n).buffer, function (b) {
        bezig = false; if (!leeft()) return; var per = b.length / al.length, o = Math.round(per * skip), chs = []; for (var c = 0; c < Math.min(2, b.numberOfChannels); c++) chs.push(b.getChannelData(c).subarray(o)); plan(chs, b.length - o, b.sampleRate); markeer(eind, lang, nextT - (b.length - o) / b.sampleRate, nextT);
      }, function () { bezig = false; if (leeft()) fail('cannot decode'); });
    }
    function werk() {
      if (!leeft()) return; try { if (kind === 'mp3') mp3(); else if (kind === 'aac') aac(); } catch (e) { return fail('decoder ' + e.message); }
      if (!leeft()) return; var v = vooruit(), nu = Date.now();
      if (ctx && loopt) merken = merken.filter(function (m) { if (m.t == null || ctx.currentTime - (ctx.outputLatency || 0) < m.t) return true; m.f(); });
      if (naad && naad.t) las(v < .6 && naad.skip == null);
      /* silence on the line: connect again before the buffer is empty, not after */
      var vroeg = kreeg > 8000 && nu - vroegT > 15000 && soft.sec() < 5;
      if (ab && nu - laatst > (vroeg ? Math.min(8000, Math.max(2500, stilMax * 1.6)) : 8000)) { if (vroeg) vroegT = nu; var x = ab; ab = null; x.abort(); las(true); log(bron + ': silent'); mis = kreeg > 8000 ? 0 : mis + 1; if (mis > 5) return fail('net silent'); verbind(); }
      if (!loopt) {
        if (v >= doel || v > 1.5 && nu - vulSinds > doel * 1000 + 1500) { loopt = true; resumeT = nu; resumeC = ctx.currentTime; ctx.resume(); speeltNu(); }
        else if (nu - vulSinds > 25000) fail(totaal ? 'too little data' : 'net no data');
      } else {
        if (resumeT && nu - resumeT > 4000) { if (ctx.currentTime - resumeC < .5) return fail('no sound'); resumeT = 0; }
        if (v < .2) { loopt = false; vulSinds = nu; ctx.suspend(); hapering(); clearTimeout(okT); rust(true); setState('vullen'); }
      }
    }
    var tik = setInterval(werk, 150);
    soft = { merk: function (voor, f) { merken.push({ p: totaal + (naad ? naad.n : 0) + voor, t: null, f: f, z: naad }); }, sec: function () { return vooruit() + (qn + frames.reduce(function (n, f) { return n + f.length; }, 0)) / bps; }, vol: function (v) { if (gain) gain.gain.value = v; },
      stop: function () { merken.forEach(function (m) { m.f(); }); merken = []; clearInterval(tik); clearTimeout(verbT); if (ab) ab.abort(); if (ctx) try { ctx.close(); } catch (e) {} if (dec) { var d = dec; d.ready.then(function () { d.free(); }, function () {}); } } };
    verbind();
  }

  /* engines 'mse' and 'tv' */
  function vul() {
    clearInterval(vulT); clearTimeout(watch); rust(true); setState('vullen'); var t0 = Date.now(), mijn = run;
    vulT = setInterval(function () {
      if (!want || mijn !== run) { clearInterval(vulT); return; }
      var b = bufSec(), wacht = Date.now() - t0;
      if (b < doel && wacht < doel * 1000 + 1500) return;
      if (motor === 'mse' && b < 1) { if (wacht > 12000) fail('no data'); return; }
      clearInterval(vulT); var p = au.play(); if (p && p.catch) p.catch(function (e) { if (e.name === 'NotAllowedError') stop(); });
      watch = setTimeout(function () { fail('does not start'); }, motor === 'mse' ? 8000 : 20000);
    }, 200);
  }
  function mseStart(url) {
    var mijn = run, ms = new MediaSource(), q = [], qn = 0, sb;
    function mis(w) { if (mijn === run && want) fail(w); }
    function voer() {
      if (mijn !== run || !sb || sb.updating || ms.readyState !== 'open') return;
      try {
        if (sb.buffered.length && au.currentTime - sb.buffered.start(0) > 60) { sb.remove(0, au.currentTime - 20); return; }
        if (qn < 4096) return; var all = plak(q, qn); q = []; qn = 0; sb.appendBuffer(all);
      } catch (e) { mis(e.name); }
    }
    ms.addEventListener('sourceopen', function () {
      URL.revokeObjectURL(au.src); if (mijn !== run) return;
      stroom = haal(url, {
        kop: function (ct) { if (mijn !== run) return; try {
          var type = soort(ct) === 'aac' ? 'audio/aac' : 'audio/mpeg'; if (!MediaSource.isTypeSupported(type)) throw new Error('codec');
          sb = ms.addSourceBuffer(type); try { sb.mode = 'sequence'; } catch (e) {}
          sb.addEventListener('updateend', voer); sb.addEventListener('error', function () { mis('decoder'); });
        } catch (e) { mis(e.message); } },
        data: function (d) { if (mijn !== run) return; q.push(d); qn += d.length; voer(); }, klaar: mis });
    }, { once: true });
    au.src = URL.createObjectURL(ms);
  }
  function stop() { want = false; opruimen(); rust(false); setState('stil'); paint(true); }
  function toggle() { if (want) stop(); else if (cur) { want = true; nieuw(); start(); paint(true); } else toast(_('Kies eerst een zender')); }
  function step(d) {
    var q = queue.length ? queue : cache[CC] || recent; if (!q.length) return;
    var i = cur ? q.findIndex(function (s) { return s.id === cur.id; }) : -1; play(q[i < 0 ? 0 : (i + d + q.length) % q.length], q);
    if (!npOpen) toast(cur.name);
  }
  au.addEventListener('playing', function () { if (motor !== 'app') speeltNu(); });
  au.addEventListener('waiting', function () { /* only step in when the sound has really stopped */
    if (!want || motor === 'app' || state !== 'speelt') return; var t = au.currentTime, mijn = run;
    setTimeout(function () {
      if (!want || mijn !== run || state !== 'speelt' || au.currentTime - t > .15) return; clearTimeout(okT); hapering();
      if (motor === 'mse') { au.pause(); vul(); return; }
      setState('vullen'); watch = setTimeout(function () { fail('stays silent'); }, 15000); /* don't pause the TV player: that breaks live streams */
    }, 1000);
  });
  au.addEventListener('timeupdate', function () { if (motor === 'tv' && state === 'vullen' && !au.paused && au.currentTime > 0 && speelSinds) speeltNu(); });
  au.addEventListener('error', function () { if (want && motor !== 'app' && au.getAttribute('src')) fail('code ' + (au.error ? au.error.code + ' ' + (au.error.message || '').slice(0, 40) : '')); });
  au.addEventListener('ended', function () { if (want && motor !== 'app') fail('ended'); });
  function toggleFav(s, zeker) {
    var had = isFav(s); if (had && s.eigen && !zeker) return eigenPopup(favs.filter(function (f) { return f.id === s.id; })[0]); favs = had ? favs.filter(function (f) { return f.id !== s.id; }) : favs.concat([s]); save('favs', favs);
    toast(_(had ? '{x} verwijderd uit favorieten' : '{x} staat in je favorieten', s.name));
    if (scr.draw) scr.draw(); else redraw(); paintPlayer();
  }
  function cycleSleep() { sleepI = (sleepI + 1) % SLEEP.length; sleepEnd = SLEEP[sleepI] ? Date.now() + SLEEP[sleepI] * 60000 : 0; toast(sleepEnd ? _('Radio stopt over {x} minuten', SLEEP[sleepI]) : _('Slaaptimer uit')); }
  function showNow(on) {
    if (on && !cur) return; npOpen = on; btnI = 1; $('now').className = on ? 'show' : ''; document.body.classList.toggle('np', !!on); paintPlayer(); if (on) paint(true);
    if (!on) { if (scr.k === 'home' && scr.draw) scr.draw(); else paint(); }
  }

  /* ---------- updates through GitHub Releases ----------
     The repository's latest release is compared with VERSIE. Homebrew Channel does the installing:
     it downloads the file and checks the SHA-256 that GitHub lists for it.
     The repository is looked up by its ID, so updates keep working when the owner's name changes. */
  var REPO = 1498968884, REL = /^https:\/\/github\.com\/[\w.-]+\/nexora-radio\/releases\//, pop = null, nieuwste = null, brug = null;
  function nieuwer(a, b) { a = a.split('.'); b = b.split('.'); for (var i = 0; i < 3; i++) { var d = (+a[i] || 0) - (+b[i] || 0); if (d) return d > 0; } return false; }
  function zoekUpdate(zelf) {
    tekst('https://api.github.com/repositories/' + REPO + '/releases/latest', function (x) {
      var j, v, f; try { j = JSON.parse(x); v = (/^v?(\d+\.\d+\.\d+)$/.exec(String(j.tag_name).trim()) || [])[1]; } catch (e) {}
      if (!v) { if (zelf) toast(_('Zoeken naar updates is niet gelukt')); return; }
      f = (j.assets || []).filter(function (a) { return /\.ipk$/i.test(a.name) && REL.test(a.browser_download_url) && /^sha256:[0-9a-f]{64}$/i.test(a.digest || ''); })[0];
      if (!f || !nieuwer(v, VERSIE)) { nieuwste = null; if (zelf) toast(_('Je hebt de nieuwste versie')); return; }
      nieuwste = { v: v, bron: (REL.exec(f.browser_download_url)[0]).replace(/^https:\/\/|\/$/g, ''), url: f.browser_download_url, hash: f.digest.slice(7).toLowerCase(),
        tekst: String(j.body || '').replace(/\r/g, '').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^#+\s*/gm, '').replace(/^\s*[-*+]\s+/gm, '\u2022 ').replace(/[*_`]{1,3}/g, '').replace(/<[^>]+>/g, '').replace(/\n{2,}/g, '\n').trim().slice(0, 600) };
      var l = load('later', {}); if (zelf || l.v !== v || Date.now() - l.t > 86400000) toonUpdate();
    }, function () { if (zelf) toast(_('Zoeken naar updates is niet gelukt')); });
  }
  function popup(o) {
    clearTimeout(held); held = null; if (veld()) veld().blur(); pop = o; if (o.i == null) o.i = 0; $('pop').className = 'show';
    $('pVak').className = o.qr ? 'metqr' : ''; $('pHoes').textContent = ''; $('pHoes').style.backgroundImage = 'none'; if (o.qr) $('pHoes').appendChild(o.qr);
    $('pHoes').style.display = o.hoes || o.qr ? '' : 'none'; if (o.hoes && !o.qr) $('pHoes').style.backgroundImage = 'url("' + encodeURI(o.hoes).replace(/"/g, '') + '")';
    $('pTitel').textContent = o.titel; $('pSub').textContent = o.sub || ''; $('pTekst').textContent = o.tekst || ''; $('pTekst').style.display = o.tekst ? '' : 'none';
    $('pBalk').style.display = o.balk == null ? 'none' : ''; $('pVul').style.width = Math.max(2, Math.min(100, o.balk || 0)) + '%';
    var k = $('pKnoppen'); k.textContent = ''; (o.knoppen || []).forEach(function (b, i) { var e = pill('', b[0], i === o.i ? ' foc' : ''); e.onmouseenter = function () { if (moved && pop === o && o.i !== i) { o.i = i; popup(o); } }; e.onclick = function () { b[1](); }; k.appendChild(e); });
  }
  function popDicht() { pop = null; $('pop').className = ''; }
  function popToets(k) {
    var b = pop.knoppen || []; if (!b.length) return;
    if (k === 37 || k === 39) { pop.i = Math.max(0, Math.min(b.length - 1, pop.i + (k === 39 ? 1 : -1))); popup(pop); }
    else if (k === 13) b[pop.i][1](); else if (k === 461 || k === 27 || k === 8) b[b.length - 1][1]();
  }
  function toonUpdate() {
    if (!nieuwste || pop) return;
    popup({ titel: _('Update beschikbaar'), sub: _('Versie {x} is klaar om te installeren', nieuwste.v) + '. ' + _('Je hebt nu versie {x}.', VERSIE), tekst: nieuwste.tekst,
      knoppen: [[_('Nu bijwerken'), werkBij], [_('Later'), function () { save('later', { v: nieuwste.v, t: Date.now() }); popDicht(); }]] });
  }
  function werkBij() {
    var n = nieuwste, klaar = false, wacht; stop();
    function mislukt(w) {
      if (klaar) return; klaar = true; clearTimeout(wacht); log('update: ' + w);
      popup({ titel: _('Bijwerken vanaf de tv is niet gelukt'), sub: _("Automatisch bijwerken werkt alleen op tv's met Homebrew Channel. Download de nieuwe versie op:"), tekst: n.bron + '\n(' + String(w).slice(0, 120) + ')', knoppen: [[_('Opnieuw proberen'), werkBij], [_('Sluiten'), popDicht]] });
    }
    function stap(t, p) { popup({ titel: _('Versie {x}', n.v), sub: t, tekst: _('De app sluit zichzelf zo. Open hem daarna opnieuw.'), balk: p }); clearTimeout(wacht); wacht = setTimeout(function () { mislukt('timeout'); }, 120000); }
    if (!window.PalmServiceBridge) return mislukt('Homebrew Channel');
    stap(_('Downloaden'), 2);
    function installeer() {
      try {
        brug = new PalmServiceBridge();
        brug.onservicecallback = function (m) {
          if (klaar) return; try { m = JSON.parse(m); } catch (e) { return; }
          if (m.returnValue === false || m.errorText) return mislukt(m.errorText || m.errorCode || 'error');
          if (m.finished) { klaar = true; clearTimeout(wacht); popup({ titel: _('Versie {x}', n.v), sub: _('Klaar. Sluit de app en open hem opnieuw.'), balk: 100, knoppen: [[_('Sluiten'), function () { window.close(); }]] }); return; }
          var d = /down/i.test(m.statusText || ''); stap(d ? _('Downloaden') : _('Installeren'), d ? Math.min(80, (+m.progress || 0) * .8) : 90);
        };
        brug.call('luna://org.webosbrew.hbchannel.service/install', JSON.stringify({ ipkUrl: n.url, ipkHash: n.hash, id: 'com.nexora.radio', subscribe: true }));
      } catch (e) { mislukt(e.message); }
    }
    dienst('sluit', {}, installeer, installeer); /* close the old background service, so the new one starts */
  }

  /* our own repository in Homebrew Channel: it opens with the address filled in */
  var BRONADRES = 'https://raw.githubusercontent.com/nexoraDV/nexora-radio/main/homebrew.json';
  function luna(adres, p, goed, fout) {
    if (!window.PalmServiceBridge) return fout(); var b = new PalmServiceBridge(), af = false, t = setTimeout(function () { klaar(fout); }, 5000); bruggen.push(b);
    function klaar(f) { if (af) return; af = true; clearTimeout(t); bruggen = bruggen.filter(function (x) { return x !== b; }); f(); }
    b.onservicecallback = function (m) { try { m = JSON.parse(m); } catch (e) { m = {}; } klaar(m.returnValue === true ? goed : fout); };
    try { b.call('luna://' + adres, JSON.stringify(p)); } catch (e) { klaar(fout); }
  }
  /* Screen off while the radio keeps playing, with the red button or on the player. Idea and first version: Valnjes (issue 3 on GitHub).
     Any button brings the picture back. */
  var donker = false, donkerT = 0, POWER = 'com.webos.service.tvpower/power/';
  function scherm(m, goed, fout) {
    luna(POWER + m, {}, goed, function () { /* not allowed for the app itself: ask Homebrew Channel, when the TV has it */
      luna('org.webosbrew.hbchannel.service/exec', { command: "luna-send -n 1 'luna://" + POWER + m + "' '{}' | grep -Eq '\"returnValue\": *true'" }, goed, fout); });
  }
  /* black right away; on an OLED TV that already switches the pixels off. Then ask the TV to turn off the screen itself */
  function schermUit() {
    if (donker) return; donker = true; donkerT = Date.now(); $('zwart').className = 'aan'; scherm('turnOffScreen', volgStand, function () {});
  }
  function licht() { donker = false; toetsT = Date.now(); $('zwart').className = ''; }
  /* some TVs keep the button press that wakes the screen for themselves: follow the state of the screen */
  function volgStand() {
    if (!window.PalmServiceBridge) return; var b = new PalmServiceBridge(), uit = false; bruggen.push(b);
    function stop() { bruggen = bruggen.filter(function (x) { return x !== b; }); try { b.cancel(); } catch (e) {} }
    b.onservicecallback = function (m) { try { m = JSON.parse(m); } catch (e) { return; } if (!donker || m.returnValue === false) return stop(); if (/screen off/i.test(m.state)) uit = true; else if (uit && /^active$/i.test(m.state)) { stop(); setTimeout(function () { if (donker) licht(); }, 400); } };
    try { b.call('luna://' + POWER + 'getPowerState', JSON.stringify({ subscribe: true })); } catch (e) { stop(); }
  }
  /* true: this press only woke up the screen */
  function wekScherm() {
    if (!donker) return false; if (Date.now() - donkerT < 700) return true; licht(); scherm('turnOnScreen', function () {}, function () {}); return true;
  }
  /* not every TV starts its screen saver while the radio plays: turn the screen off after some minutes without a button press */
  var UITNA = [0, 2, 5, 10, 30], uitNa = load('uitNa', 0);
  ['mousemove', 'wheel'].forEach(function (n) { document.addEventListener(n, function () { toetsT = Date.now(); }, true); });
  setInterval(function () { if (uitNa && want && !donker && !pop && !document.hidden && Date.now() - toetsT > uitNa * 60000) schermUit(); }, 5000);
  ['mousedown', 'click'].forEach(function (n) { document.addEventListener(n, function (e) { if (donker && wekScherm()) { e.preventDefault(); e.stopPropagation(); } }, true); });
  function homebrewOpen() {
    popDicht(); luna('com.webos.applicationManager/launch', { id: 'org.webosbrew.hbchannel', params: { launchMode: 'addRepository', url: BRONADRES } }, function () {}, function () {
      popup({ titel: 'Homebrew Channel', sub: _('Homebrew Channel ging niet open. Vul dit adres daar zelf in bij de instellingen:'), tekst: BRONADRES, knoppen: [[_('Sluiten'), popDicht]] }); });
  }
  function homebrewMelding(na) {
    popup({ titel: _('Nu ook via Homebrew Channel'), sub: _('Voeg Nexora Radio daar toe als bron. Je kunt de app dan ook in Homebrew Channel installeren en bijwerken.'), tekst: _('Homebrew Channel opent met het adres al ingevuld. Kies daar Add repository.') + (na ? '\n' + _('Je vindt dit later terug bij Instellingen.') : ''),
      knoppen: [[_('Toevoegen'), homebrewOpen], [na ? _('Later') : _('Sluiten'), function () { popDicht(); if (na) na(); }]] });
  }

  /* No screen saver of our own and no blocking: the TV's setting decides if and when it starts. */
  function tick() {
    $('diag').style.display = state === 'fout' || diagAan ? '' : 'none';
    if (npOpen) $('diag').textContent = (want ? 'Buffer ' + Math.round(bufSec()) + ' s, dropouts: ' + stalls + ', player: ' + motor + (motor === 'tv' ? '' : '/' + bron) + ', ' : '') + 'screen ' + Math.round(window.innerWidth * (window.devicePixelRatio || 1)) + 'x' + Math.round(window.innerHeight * (window.devicePixelRatio || 1)) + ', version ' + VERSIE + (want ? '\nSong: ' + (nummer ? nummer.a + ' / ' + nummer.t : 'not sent by the station') + ', cover: ' + (hoesAan ? hoesInfo || 'none' : 'off') : '') + (logs.length && (state === 'fout' || logs.length > 2) ? '\n' + logs.slice(-7).join('\n') : '');
    var d = new Date(), t = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    if (tick.t !== t) { tick.t = t; [].forEach.call(document.querySelectorAll('.clk'), function (e) { e.textContent = t; });
      if (sleepEnd) paintPlayer(); }
    if (sleepEnd) { var l = sleepEnd - Date.now(); if (l <= 0) { sleepEnd = 0; sleepI = 0; stop(); } else if (l < 20000) setVol(l / 20000); }
  }
  setInterval(tick, 1000);

  /* ---------- controls ---------- */
  function arrow(k) {
    scr.tik = 1;
    var dx = k === 39 ? 1 : k === 37 ? -1 : 0, dy = k === 40 ? 1 : k === 38 ? -1 : 0;
    if (scr.pak && !npOpen) { scr.schuif(dx, dy); return; }
    if (npOpen) { if (dx) { btnI = Math.max(0, Math.min(btnDefs().length - 1, btnI + dx)); paintPlayer(); } else if (dy > 0) showNow(false); return; }
    if (stijl === 'speler') {
      if (zone === 'bar') { if (dx) barI = Math.max(0, Math.min(btnDefs().length - 1, barI + dx)); else if (dy < 0) zone = fr ? 'body' : 'top'; paint(); return; }
      if (zone === 'top') {
        var mx = TABS.length + zijFavs().length - 1;
        if (dy) { if (dy > 0 && tabI >= mx) { if (BAR) zone = 'bar'; } else tabI = Math.max(0, Math.min(mx, tabI + dy)); } else if (dx > 0 && fr) zone = 'body'; paint(); return;
      }
      if (fr && dx < 0 && !fr.i && !(scr.k === 'kies' && !CC) && !scr.eerste) { zone = 'top'; tabI = Math.max(0, TABS.findIndex(function (t) { return t[0] === tabVan(scr.k); })); if (veld()) veld().blur(); paint(); return; }
    } else if (stijl === 'bios' && zone === 'top' && dx) { tabI = Math.max(0, Math.min(miniKan() ? TABS.length : TABS.length - 1, tabI + dx)); paint(); return; }
    if (zone === 'top') { if (dx) { var m = TABS.length; if (tabI === m) tabI = dx > 0 ? 0 : m; else if (tabI === 0 && dx < 0) tabI = miniKan() ? m : 0; else tabI = Math.min(m - 1, tabI + dx); } else if (dy > 0 && fr) zone = 'body'; paint(); return; }
    if (!fr) return;
    if (dx) fr.i = Math.max(0, Math.min(fr.n - 1, fr.i + dx));
    else {
      var i = rows.indexOf(fr) + dy; while (rows[i] && !rows[i].n) i += dy;
      if (rows[i]) { var o = fr; fr = rows[i]; if (!o.title && !o.build && !fr.title && !fr.build || o.snel && fr.snel) fr.i = Math.min(o.i, fr.n - 1); }
      else if (stijl === 'speler') { if (dy > 0 && BAR) zone = 'bar'; }
      else if (dy < 0 && !(scr.k === 'kies' && !CC) && !scr.eerste) { zone = 'top'; tabI = Math.max(0, TABS.findIndex(function (t) { return t[0] === tabVan(scr.k); })); }
    }
    var vd = veld(); if (vd && (zone === 'top' || !fr.items || fr.items[0] !== vd)) vd.blur();
    paint();
  }
  function ok() {
    if (npOpen) { btnDefs()[btnI][2](); paintPlayer(); }
    else if (zone === 'bar') doeKnop(barI);
    else if (zone === 'top') { if (stijl === 'speler' && tabI >= TABS.length) { var zf = zijFavs()[tabI - TABS.length]; if (zf) play(zf, favs.slice()); } else if (tabI === TABS.length) showNow(true); else go(TABS[tabI][0]); }
    else if (fr) fr.ok(fr.i);
  }
  function focNr() { return !npOpen && zone === 'body' && fr && fr.nr ? fr.nr[fr.i] : null; }
  function focSt() { return npOpen ? cur : zone === 'body' && fr && fr.st ? fr.st[fr.i] : null; }
  function back() {
    if (npOpen) return showNow(false);
    if (scr.k === 'eigen') { if (veld()) return veld().blur(); return go('fav'); }
    if (scr.terug && scr.terug()) return;
    if (scr.k === 'land') return go('landen');
    if (scr.k === 'taal') return go('inst', 4);
    if (scr.k === 'stijl') return go(scr.eerste ? 'home' : 'inst');
    if (scr.k === 'kies') { if (CC) return go('inst'); land2(GOK && cname(GOK) !== GOK ? GOK : 'NL'); return go('home'); }
    if (zone !== 'top') { zone = 'top'; tabI = TABS.findIndex(function (t) { return t[0] === scr.k; }); if (veld()) veld().blur(); return paint(); }
    if (scr.k !== 'home') return go('home');
    if (window.PalmSystem && PalmSystem.platformBack) PalmSystem.platformBack(); else window.close();
  }
  var held = null, longDone = false, diagAan = load('diag', false);
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, q = veld(), typing = !!q; moved = false;
    if (donker && !(k === 33 || k === 34 || k === 415 || k === 19 || k === 10252 || k === 413)) { e.preventDefault(); if (!e.repeat) wekScherm(); return; } /* CH, play and stop work with the screen off */
    if (pop) { e.preventDefault(); if (!e.repeat) popToets(k); return; }
    if (k === 403) { e.preventDefault(); if (!e.repeat) schermUit(); return; }
    if (k === 415 || k === 19 || k === 10252 || k === 413) { e.preventDefault(); if (k === 415 ? !want : k === 10252 || want) toggle(); return; }
    if (k === 33 || k === 34) { e.preventDefault(); if (!e.repeat) step(k === 33 ? 1 : -1); return; }
    if (k === 405) { if (focNr()) { bewaar(focNr()); return; } var s = focSt() || cur; if (s) toggleFav(s); return; }
    if (k === 404) { diagAan = !diagAan; tick(); return; }
    if (k === 406) { e.preventDefault(); if (npOpen) showNow(false); go('zoek'); return; }
    if (k === 461 || k === 27 || (k === 8 && !typing)) { e.preventDefault(); back(); return; }
    if (typing && k !== 38 && k !== 40) { if (k === 13) { e.preventDefault(); clearTimeout(qT); q.blur(); longDone = true; scr.run(); } return; }
    if (k >= 37 && k <= 40) { e.preventDefault(); arrow(k); return; }
    if (k === 13) { e.preventDefault(); if (e.repeat || held) return; longDone = false;
      held = setTimeout(function () { var nr = focNr(); if (nr && !npOpen) { longDone = true; bewaar(nr); return; } var s = focSt(); if (s && !npOpen) { longDone = true; toggleFav(s); } }, 650); }
  });
  document.addEventListener('keyup', function (e) { if (e.keyCode !== 13) return; if (pop) { held = null; longDone = false; return; } var h = held; clearTimeout(held); held = null; if (h && !longDone) ok(); longDone = false; });
  document.addEventListener('mousemove', function () { moved = true; });
  var wT = 0;
  document.addEventListener('wheel', function (e) { moved = false; if (Date.now() - wT < 90 || npOpen || pop) return; wT = Date.now(); if (zone === 'top' && (e.deltaY < 0 || stijl === 'speler')) return; arrow(e.deltaY > 0 ? 40 : 38); });
  $('mini').onclick = function () { showNow(true); };

  achtergrond('start', null, 255, false); paintPlayer(); tick(); go(CC ? 'home' : 'kies'); refreshServers(); vraagTv();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) vraagTv(); });
  var vorige = load('versie', ''); if (vorige && vorige !== VERSIE) setTimeout(function () { toast(_('Bijgewerkt naar versie {x}', VERSIE)); }, 2500); save('versie', VERSIE);
  function autoUpdate() { if (!pop && CC && !scr.eerste && !veld() && scr.k !== 'eigen' && !scr.sorteer) zoekUpdate(false); }
  /* once, and only on a TV that has Homebrew Channel */
  if (vorige && !load('hbMeld', 0)) luna('org.webosbrew.hbchannel.service/getConfiguration', {}, function () { setTimeout(function () { if (pop || !CC || npOpen || veld() || scr.k !== 'home') return; save('hbMeld', 1); homebrewMelding(autoUpdate); }, 3000); }, function () {});
  setTimeout(autoUpdate, 6000); setInterval(autoUpdate, 6 * 3600000);
})();
