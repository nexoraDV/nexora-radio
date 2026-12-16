/* Small QR code maker for Nexora Radio: byte mode, level L, versions 1 to 10. NexoraQR(text) returns rows of 0 and 1, or null when the text is too long. */
window.NexoraQR = function (text) {
  var bytes = unescape(encodeURIComponent(text)).split('').map(function (c) { return c.charCodeAt(0); });
  /* per version: check bytes per block, then the data bytes of each block */
  var T = [0, [7, 19], [10, 34], [15, 55], [20, 80], [26, 108], [18, 68, 68], [20, 78, 78], [24, 97, 97], [30, 116, 116], [18, 68, 68, 69, 69]];
  var A = [0, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  var v = 0, cap = 0, i, j, k;
  for (i = 1; i <= 10 && !v; i++) { cap = T[i].slice(1).reduce(function (a, b) { return a + b; }, 0); if (bytes.length <= cap - (i > 9 ? 3 : 2)) v = i; }
  if (!v) return null;

  /* data */
  var bits = []; function put(x, n) { while (n--) bits.push(x >> n & 1); }
  put(4, 4); put(bytes.length, v > 9 ? 16 : 8); bytes.forEach(function (b) { put(b, 8); });
  put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  var data = []; for (i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  for (i = 0; data.length < cap; i++) data.push(i % 2 ? 17 : 236);

  /* Reed-Solomon check bytes */
  var E = [], L = [], x = 1; for (i = 0; i < 255; i++) { E[i] = x; L[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  function mul(a, b) { return a && b ? E[(L[a] + L[b]) % 255] : 0; }
  var ne = T[v][0], g = [1]; for (i = 0; i < ne; i++) { var h = g.concat(0); g.forEach(function (c, q) { h[q + 1] ^= mul(c, E[i]); }); g = h; }
  var at = 0, blocks = T[v].slice(1).map(function (n) {
    var d = data.slice(at, at += n), r = d.concat(g.slice(1).map(function () { return 0; }));
    for (var a = 0; a < n; a++) { var f = r[a]; if (f) g.forEach(function (c, q) { r[a + q] ^= mul(c, f); }); }
    return [d, r.slice(n)];
  });
  var out = []; [0, 1].forEach(function (p) { for (i = 0; i < 120; i++) blocks.forEach(function (b) { if (i < b[p].length) out.push(b[p][i]); }); });

  /* fixed patterns; m = module, f = fixed */
  var n = 17 + 4 * v, m = [], f = []; for (i = 0; i < n; i++) { m.push([]); f.push([]); for (j = 0; j < n; j++) { m[i][j] = 0; f[i][j] = 0; } }
  function set(r, c, on) { if (r >= 0 && c >= 0 && r < n && c < n) { m[r][c] = on ? 1 : 0; f[r][c] = 1; } }
  for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  [[3, 3], [3, n - 4], [n - 4, 3]].forEach(function (p) { for (var a = -4; a <= 4; a++) for (var b = -4; b <= 4; b++) { var d = Math.max(Math.abs(a), Math.abs(b)); set(p[0] + a, p[1] + b, d !== 2 && d !== 4); } });
  A[v].forEach(function (r, ri) { A[v].forEach(function (c, ci) {
    var e = A[v].length - 1; if (!ri && !ci || !ri && ci === e || ri === e && !ci) return;
    for (var a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++) set(r + a, c + b, Math.max(Math.abs(a), Math.abs(b)) !== 1);
  }); });
  function format(mask) {
    var d = 8 | mask, r = d; for (k = 0; k < 10; k++) r = r << 1 ^ (r >> 9) * 1335; var b = (d << 10 | r) ^ 21522;
    for (k = 0; k < 15; k++) { var on = b >> k & 1; if (k < 6) set(k, 8, on); else if (k < 8) set(k + 1, 8, on); else if (k === 8) set(8, 7, on); else set(8, 14 - k, on); if (k < 8) set(8, n - 1 - k, on); else set(n - 15 + k, 8, on); }
    set(n - 8, 8, 1);
  }
  format(0);
  if (v > 6) { var r = v; for (k = 0; k < 12; k++) r = r << 1 ^ (r >> 11) * 7973; var w = v << 12 | r; for (k = 0; k < 18; k++) { var a = n - 11 + k % 3, b = Math.floor(k / 3); set(a, b, w >> k & 1); set(b, a, w >> k & 1); } }

  /* data in zigzag */
  k = 0; for (var c = n - 1; c > 0; c -= 2) { if (c === 6) c = 5; for (i = 0; i < n; i++) for (j = 0; j < 2; j++) { var y = (c + 1 & 2) === 0 ? n - 1 - i : i, z = c - j; if (!f[y][z]) { m[y][z] = k < out.length * 8 ? out[k >> 3] >> 7 - (k & 7) & 1 : 0; k++; } } }

  /* choose the mask with the lowest penalty */
  var M = [function (r, c) { return (r + c) % 2; }, function (r) { return r % 2; }, function (r, c) { return c % 3; }, function (r, c) { return (r + c) % 3; }, function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2; },
    function (r, c) { return r * c % 2 + r * c % 3; }, function (r, c) { return (r * c % 2 + r * c % 3) % 2; }, function (r, c) { return ((r + c) % 2 + r * c % 3) % 2; }];
  function flip(q) { for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (!f[r][c] && !M[q](r, c)) m[r][c] ^= 1; }
  function penalty() {
    var p = 0, dark = 0, lines = m.map(function (r) { return r.join(''); }); for (var c = 0; c < n; c++) lines.push(m.map(function (r) { return r[c]; }).join(''));
    lines.forEach(function (s) { (s.match(/0{5,}|1{5,}/g) || []).forEach(function (t) { p += t.length - 2; }); for (var q = 0; q < n - 10; q++) { var t = s.substr(q, 11); if (t === '10111010000' || t === '00001011101') p += 40; } });
    for (var r = 0; r < n; r++) for (c = 0; c < n; c++) { dark += m[r][c]; if (r && c && m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) p += 3; }
    return p + Math.floor(Math.abs(dark * 20 / n / n - 10)) * 10;
  }
  var best = 0, low = 1e9; for (i = 0; i < 8; i++) { format(i); flip(i); var s = penalty(); if (s < low) { low = s; best = i; } flip(i); }
  format(best); flip(best); return m;
};
