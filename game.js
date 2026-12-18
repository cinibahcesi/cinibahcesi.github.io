/* Çini Bahçesi – sakin bir taş eşleştirme bulmacası
   Tek dosyalık oyun motoru + arayüz. Harici kütüphane yok, tamamen çevrimdışı çalışır. */
(function () {
'use strict';

// ---------------------------------------------------------------- Motifler
// 1.4: Renkli motifler. Her motif 100x100'lük bir alana çizilir. Yer tutucular faceSVG'de doldurulur:
// {P} = renk takımının parlak geçişli ana rengi, {L} açık tonu, {D} koyu tonu;
// {G}/{GD} yaprak yeşilleri, {Y} altın, {W} beyaz, {B} kahverengi, {K} koyu (göz bebeği vb.).
var MOTIFS = {
  lale: '<path d="M50 88c-10-2-18-10-20-20 9 2 16 8 20 16z" fill="{G}"/><path d="M50 80c8-2 14-8 16-16-7 2-13 7-16 12z" fill="{G}"/>' +
        '<rect x="48" y="58" width="4" height="32" rx="2" fill="{GD}"/>' +
        '<path d="M48 62c-13 0-22-10-23-28 8 4 15 10 19 18z" fill="{D}"/><path d="M52 62c13 0 22-10 23-28-8 4-15 10-19 18z" fill="{D}"/>' +
        '<path d="M50 12C41 22 36 30 36 44c0 11 6 18 14 18s14-7 14-18c0-14-5-22-14-32z" fill="{P}"/>' +
        '<path d="M44 26c-3 6-4 12-3 18" stroke="{W}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>',
  karanfil: '<rect x="48" y="68" width="4" height="22" rx="2" fill="{GD}"/><path d="M50 84c6-8 14-10 22-10-4 7-12 11-22 10z" fill="{G}"/>' +
        '<path d="M43 58h14l-3 12h-8z" fill="{G}"/>' +
        '<path d="M50 62L22 34Q24 26 31 28Q33 19 41 22Q45 14 50 20Q55 14 59 22Q67 19 69 28Q76 26 78 34Z" fill="{P}"/>' +
        '<path d="M50 58L38 30M50 58V24M50 58l12-28" stroke="{W}" stroke-width="2.5" fill="none" opacity=".75"/>',
  nar: '<path d="M38 36l2-14 5 8 5-10 5 10 5-8 2 14z" fill="{D}"/><circle cx="50" cy="58" r="28" fill="{P}"/>' +
        '<g fill="{W}" opacity=".9"><circle cx="40" cy="54" r="4"/><circle cx="52" cy="50" r="4"/><circle cx="62" cy="58" r="4"/>' +
        '<circle cx="46" cy="66" r="4"/><circle cx="58" cy="70" r="4"/><circle cx="35" cy="66" r="3"/></g>' +
        '<path d="M30 46c3-6 8-10 14-12" stroke="{W}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".45"/>' +
        '<path d="M66 28c6-6 14-6 18-2-6 4-12 5-18 2z" fill="{G}"/>',
  yildiz: '<rect x="25" y="25" width="50" height="50" rx="3" fill="{D}"/><rect x="25" y="25" width="50" height="50" rx="3" transform="rotate(45 50 50)" fill="{P}"/>' +
        '<circle cx="50" cy="50" r="14" fill="{Y}"/><circle cx="50" cy="50" r="7" fill="{D}"/><circle cx="46" cy="46" r="3" fill="{W}" opacity=".8"/>',
  kus: '<path d="M10 82h76" stroke="{B}" stroke-width="5" stroke-linecap="round"/><path d="M70 82c6-7 14-8 18-3-6 5-12 6-18 3z" fill="{G}"/>' +
        '<path d="M46 72l-2 10M56 72l2 10" stroke="{Y}" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M30 56L8 46l7 16z" fill="{D}"/><ellipse cx="48" cy="58" rx="24" ry="17" fill="{P}"/>' +
        '<circle cx="68" cy="40" r="13" fill="{P}"/><path d="M80 38l11 4-11 4z" fill="{Y}"/>' +
        '<ellipse cx="52" cy="64" rx="15" ry="7" fill="{W}" opacity=".35"/>' +
        '<path d="M32 52c10-9 26-9 32 2-8 11-24 12-32-2z" fill="{D}"/>' +
        '<circle cx="71" cy="37" r="3.5" fill="{K}"/><circle cx="72" cy="36" r="1.2" fill="{W}"/>',
  nazar: '<circle cx="50" cy="50" r="38" fill="{P}"/><circle cx="50" cy="50" r="26" fill="{W}"/><circle cx="50" cy="50" r="16" fill="{L}"/>' +
        '<circle cx="50" cy="50" r="7" fill="{K}"/><circle cx="45" cy="45" r="3" fill="{W}"/>' +
        '<path d="M22 36c4-8 10-13 18-16" stroke="{W}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/>',
  cay: '<ellipse cx="50" cy="88" rx="27" ry="6" fill="{Y}"/><ellipse cx="50" cy="86" rx="16" ry="3" fill="{W}" opacity=".5"/>' +
        '<path d="M32 20h36c-5 14-9 22-7 34 2 12 3 20 0 28H39c-3-8-2-16 0-28 2-12-2-20-7-34z" fill="{P}"/>' +
        '<path d="M37 26h26c-2 6-4 12-4 18H41c0-6-2-12-4-18z" fill="{W}" opacity=".45"/>' +
        '<path d="M31 20h38" stroke="{Y}" stroke-width="3.5" stroke-linecap="round"/>',
  kahve: '<ellipse cx="48" cy="86" rx="31" ry="6" fill="{Y}"/>' +
        '<path d="M72 48c12 0 12 18 0 18" fill="none" stroke="{D}" stroke-width="6"/>' +
        '<path d="M24 42h48v14c0 14-10 24-24 24S24 70 24 56z" fill="{P}"/>' +
        '<path d="M40 34c-4-6 4-10 0-16M54 34c-4-6 4-10 0-16" stroke="#aab4c2" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M26 50h44" stroke="{Y}" stroke-width="3.5"/><path d="M30 58c0 8 4 13 9 16" stroke="{W}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".45"/>',
  sumbul: '<rect x="48" y="48" width="4" height="42" rx="2" fill="{GD}"/><path d="M50 88c-8-4-14-14-14-26 8 4 13 12 14 20z" fill="{G}"/>' +
        '<path d="M50 88c8-4 14-14 14-26-8 4-13 12-14 20z" fill="{G}"/>' +
        '<g fill="{P}"><circle cx="50" cy="14" r="6.5"/><circle cx="43" cy="24" r="6.5"/><circle cx="57" cy="24" r="6.5"/>' +
        '<circle cx="37" cy="35" r="6.5"/><circle cx="50" cy="35" r="6.5"/><circle cx="63" cy="35" r="6.5"/>' +
        '<circle cx="43" cy="46" r="6.5"/><circle cx="57" cy="46" r="6.5"/></g>' +
        '<g fill="{W}" opacity=".7"><circle cx="50" cy="14" r="2"/><circle cx="43" cy="24" r="2"/><circle cx="57" cy="24" r="2"/>' +
        '<circle cx="37" cy="35" r="2"/><circle cx="50" cy="35" r="2"/><circle cx="63" cy="35" r="2"/><circle cx="43" cy="46" r="2"/><circle cx="57" cy="46" r="2"/></g>',
  kelebek: '<path d="M50 50C40 24 16 16 13 33c-2 14 16 21 37 19z" fill="{P}"/><path d="M50 50C60 24 84 16 87 33c2 14-16 21-37 19z" fill="{P}"/>' +
        '<path d="M50 54C36 56 21 66 27 79c6 10 21 2 23-21z" fill="{D}"/><path d="M50 54c14 2 29 12 23 25-6 10-21 2-23-21z" fill="{D}"/>' +
        '<circle cx="29" cy="35" r="6" fill="{W}" opacity=".8"/><circle cx="71" cy="35" r="6" fill="{W}" opacity=".8"/>' +
        '<circle cx="35" cy="69" r="4" fill="{Y}"/><circle cx="65" cy="69" r="4" fill="{Y}"/>' +
        '<rect x="47" y="34" width="6" height="42" rx="3" fill="{K}"/>' +
        '<path d="M48 36c-4-8-8-12-13-14M52 36c4-8 8-12 13-14" stroke="{K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  rozet: (function () { var s = ''; for (var k = 0; k < 8; k++) s += '<ellipse cx="50" cy="26" rx="10" ry="18" fill="' + (k % 2 ? '{D}' : '{P}') + '" transform="rotate(' + (k * 45) + ' 50 50)"/>'; return s; })() +
        '<circle cx="50" cy="50" r="15" fill="{Y}"/><circle cx="50" cy="50" r="8" fill="{D}"/><circle cx="47" cy="47" r="2.5" fill="{W}" opacity=".8"/>',
  cintemani: '<path d="M14 72q9-10 18 0t18 0 18 0 18 0" fill="none" stroke="{D}" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M14 88q9-10 18 0t18 0 18 0 18 0" fill="none" stroke="{D}" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="36" cy="28" r="11" fill="{P}"/><circle cx="64" cy="28" r="11" fill="{P}"/><circle cx="50" cy="50" r="11" fill="{P}"/>' +
        '<g fill="{W}" opacity=".6"><circle cx="32" cy="24" r="3"/><circle cx="60" cy="24" r="3"/><circle cx="46" cy="46" r="3"/></g>'
};
var MOTIF_KEYS = ['lale', 'karanfil', 'nar', 'yildiz', 'kus', 'nazar', 'cay', 'kahve', 'sumbul', 'kelebek', 'rozet', 'cintemani'];
// Renk takımları: ana renk (color), açık ve koyu tonlar
var SUITS = [{ name: 'Mavi', color: '#2575e8', light: '#7db8ff', dark: '#103c8f' },
  { name: 'Kırmızı', color: '#e2283c', light: '#ff8a8a', dark: '#8c0f1f' },
  { name: 'Mor', color: '#8f3fe0', light: '#c895ff', dark: '#4f1a92' }];
var FIXED = { G: '#3cb551', GD: '#237f3a', Y: '#f5b829', W: '#ffffff', B: '#8a5a2b', K: '#231a2e' };
// Koleksiyon albümünde gösterilen motif adları ve kısa açıklamaları
var MOTIF_INFO = {
  lale: ['Lale', 'Osmanlı sanatının en sevilen çiçeği. 18. yüzyılın başına adını veren Lale Devri\'nin simgesi.'],
  karanfil: ['Karanfil', 'İznik çinilerinde laleyle birlikte en sık görülen çiçeklerden biri.'],
  nar: ['Nar', 'Taneleriyle bolluğun ve bereketin simgesi sayılır.'],
  yildiz: ['Sekiz Köşeli Yıldız', 'İç içe iki kareden oluşur. Selçuklu çinilerinin tanınmış motiflerinden.'],
  kus: ['Bülbül', 'Gül ile bülbül, Türk şiirinin ve süsleme sanatının en sevilen ikilisidir.'],
  nazar: ['Nazar Boncuğu', 'Mavi camdan yapılır, kötü gözden korunmak için takılır.'],
  cay: ['İnce Belli Bardak', 'Günün her saatinde demlenen Türk çayının vazgeçilmez bardağı.'],
  kahve: ['Türk Kahvesi', 'Kültürü ve geleneği 2013\'te UNESCO\'nun somut olmayan kültürel miras listesine girdi.'],
  sumbul: ['Sümbül', 'Kokusuyla bilinen bahar çiçeği. Çini ve kumaş desenlerinde sık kullanılır.'],
  kelebek: ['Kelebek', 'Baharın habercisi. Kanatlarındaki desenler kumaş ve halı motiflerine ilham olmuştur.'],
  rozet: ['Gül Rozet', 'Çevresel taç yapraklarıyla dairesel bir süsleme motifi.'],
  cintemani: ['Çintemani', 'Üç benek ve dalgalı çizgilerden oluşur. Güç ve uğurla ilişkilendirilir.']
};

// 36 taş türü: motif = t % 12. Renk takımı, ilk 12 türün renkleri karışık olacak şekilde dağıtılır.
function motifOf(t) { return t % 12; }
function suitOf(t) { return (Math.floor(t / 12) + t) % 3; }
function typeOf(m, s) { for (var k = 0; k < 3; k++) { var t = k * 12 + m; if (suitOf(t) === s) return t; } return m; }

function gradDef(s) {
  var S = SUITS[s];
  return '<linearGradient id="cbg' + s + '" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="' + S.light + '"/>' +
    '<stop offset=".45" stop-color="' + S.color + '"/><stop offset="1" stop-color="' + S.dark + '"/></linearGradient>';
}
// Geçişler sayfada tek bir yerde, her zaman "görünür" bir svg içinde tanımlanır. (Gizli bir ekrandaki
// taşın içindeki tanımı kullanmaya kalkınca Chrome dolguyu boş çiziyor.)
if (typeof document !== 'undefined' && document.body && !document.getElementById('cbDefs')) {
  var defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  defs.id = 'cbDefs'; defs.setAttribute('width', '0'); defs.setAttribute('height', '0'); defs.setAttribute('aria-hidden', 'true');
  defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  defs.innerHTML = '<defs>' + gradDef(0) + gradDef(1) + gradDef(2) + '</defs>';
  document.body.insertBefore(defs, document.body.firstChild);
}
var faceCache = {};
function faceSVG(t, standalone) {
  var key = t + (standalone ? 's' : '');
  if (faceCache[key]) return faceCache[key];
  var s = suitOf(t), S = SUITS[s], gid = 'cbg' + s, dots = '';
  for (var i = 0; i <= s; i++) dots += '<circle cx="' + (50 + (i - s / 2) * 16) + '" cy="119" r="5.5" fill="' + S.dark + '"/>';
  var col = { P: 'url(#' + gid + ')', L: S.light, D: S.dark };
  for (var f in FIXED) col[f] = FIXED[f];
  var body = MOTIFS[MOTIF_KEYS[motifOf(t)]].replace(/\{(GD|[PLDGYWBK])\}/g, function (m, k) { return col[k]; });
  return (faceCache[key] = '<svg ' + (standalone ? 'xmlns="http://www.w3.org/2000/svg" width="200" height="260" ' : '') +
    'viewBox="0 0 100 130" color="' + S.color + '">' + (standalone ? '<defs>' + gradDef(s) + '</defs>' : '') +
    '<g transform="translate(0 1)">' + body + '</g>' + dots + '</svg>');
}

// ---------------------------------------------------------------- Tahtalar
// Her katman: satırlar ('#' = taş), ox/oy = yarım taş cinsinden kaydırma.
// Az taşlı, katmanlı tahtalar (14–58 taş). Yarım kaydırmalı katmanlar taşları kısmen örter.
var LAYOUTS = [
  { name: 'Fidan', types: 4, layers: [
    { r: ['###', '###', '###', '###'] },
    { r: ['##', '##'], ox: 1, oy: 2 }] },
  { name: 'Lale', types: 6, layers: [
    { r: ['#.#.#', '#####', '.###.', '..#..'] },
    { r: ['####', '.##.'], ox: 1, oy: 1 },
    { r: ['##'], ox: 2, oy: 2 }] },
  { name: 'Çeşme', types: 7, layers: [
    { r: ['####', '####', '####', '####'] },
    { r: ['###', '###', '###'], ox: 1, oy: 1 },
    { r: ['##', '##'], ox: 2, oy: 2 }] },
  { name: 'Yıldız', types: 8, layers: [
    { r: ['..#..', '.###.', '#####', '.###.', '..#..'] },
    { r: ['.##.', '####', '####', '.##.'], ox: 1, oy: 1 },
    { r: ['.#.', '###', '.#.'], ox: 2, oy: 2 },
    { r: ['#'], ox: 4, oy: 4 }] },
  { name: 'Nar', types: 9, layers: [
    { r: ['.#.#.', '#####', '#####', '#####', '.###.'] },
    { r: ['####', '####', '.##.'], ox: 1, oy: 1 },
    { r: ['##', '##'], ox: 3, oy: 2 }] },
  { name: 'Minare', types: 10, layers: [
    { r: ['.#.', '###', '###', '###', '###', '###', '###', '#.#'] },
    { r: ['##', '##', '##', '##', '##', '##'], ox: 1, oy: 1 },
    { r: ['#', '#', '#', '#', '#'], ox: 2, oy: 2 }] },
  { name: 'Köprü', types: 9, layers: [
    { r: ['#####', '#####', '#...#', '#####', '#####'] },
    { r: ['####', '####', '....', '####', '####'], ox: 1 },
    { r: ['###'], ox: 2, oy: 4 },
    { r: ['#', '#'], ox: 4, oy: 1 }] },
  { name: 'Kubbe', types: 11, layers: [
    { r: ['..###..', '.#####.', '#######', '#######', '#.#.#.#'] },
    { r: ['..##..', '.####.', '######'], ox: 1, oy: 1 },
    { r: ['.###.', '#####'], ox: 2, oy: 2 },
    { r: ['#'], ox: 6, oy: 3 }] },
  { name: 'Kule', types: 12, layers: [
    { r: ['####', '####', '####', '####', '####'] },
    { r: ['####', '####', '####', '####', '####'], ox: 1, oy: 1 },
    { r: ['###', '###', '###', '###'], ox: 2, oy: 2 }] },
  { name: 'Kervansaray', types: 12, layers: [
    { r: ['#####', '#####', '#####', '#####', '#####'] },
    { r: ['####', '####', '####', '####'], ox: 1, oy: 1 },
    { r: ['###', '###', '###'], ox: 2, oy: 2 },
    { r: ['##', '##'], ox: 3, oy: 3 },
    { r: ['#'], ox: 4, oy: 4 }] },
  { name: 'Saray', types: 13, layers: [
    { r: ['#####', '#####', '#####', '#####', '#####', '#####'] },
    { r: ['####', '####', '####', '####', '####'], ox: 1, oy: 1 },
    { r: ['###', '###', '###'], ox: 2, oy: 3 }] },
  { name: 'Saray Bahçesi', types: 15, layers: [
    { r: ['#.###.#', '#######', '#######', '#######', '#.###.#'] },
    { r: ['##..##', '######', '######', '##..##'], ox: 1, oy: 1 },
    { r: ['#####', '#.#.#', '#####'], ox: 2, oy: 2 },
    { r: ['####', '####'], ox: 3, oy: 3 }] }
];
var TRAY_SIZE = 4;

function buildPositions(layout) {
  var pos = [];
  layout.layers.forEach(function (L, z) {
    L.r.forEach(function (row, i) {
      for (var j = 0; j < row.length; j++) if (row[j] === '#') pos.push({ x: j * 2 + (L.ox || 0), y: i * 2 + (L.oy || 0), z: z });
    });
  });
  if (pos.length % 2) pos.pop();
  return pos;
}

// Taşın neden alınamadığı: 'ust' = üstünde (kısmen bile olsa) taş var,
// 'yan' = aynı katta hem sağında hem solunda taş var, null = serbest.
function blockReason(a, list) {
  var left = false, right = false;
  for (var i = 0; i < list.length; i++) {
    var b = list[i]; if (b === a) continue;
    var dx = b.x - a.x, dy = b.y - a.y;
    if (dy >= 2 || dy <= -2) continue;
    if (b.z > a.z) { if (dx < 2 && dx > -2) return 'ust'; }
    else if (b.z === a.z) { if (dx === -2) left = true; else if (dx === 2) right = true; }
  }
  return left && right ? 'yan' : null;
}
// Serbest taş: üstü açık VE sağ ya da sol yanından en az biri boş.
function isFree(a, list) { return blockReason(a, list) === null; }

function mulberry32(a) {
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuffle(arr, rng) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var x = arr[i]; arr[i] = arr[j]; arr[j] = x; } return arr; }
function pickWeighted(list, rng) {
  var tot = 0, i; for (i = 0; i < list.length; i++) tot += 1 + list[i].z * 2;
  var r = rng() * tot; for (i = 0; i < list.length; i++) { r -= 1 + list[i].z * 2; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}

// Çözülebilir dağıtım: tahtayı taşları tek tek (her seferinde serbest olan birini) kaldırarak "oynar"
// ve bu çözüm sırasına türleri dağıtır. Sırada aynı anda en fazla diff.k çift "açık" kalır
// (açılmış ama eşi henüz gelmemiş). k <= TRAY_SIZE - 1 olduğu sürece bu sırayla oynayan
// kutucuğu asla doldurmaz, yani her dağıtımın kesin bir çözümü vardır.
// k = 1: eşler art arda gelir (kolay). k = 3: çiftler iç içe geçer, oyuncu sırayı düşünmek zorunda kalır.
// diff.p: açık çift varken yeni çift açma olasılığı (yüksek = daha zor).
function deal(positions, pairTypes, rng, diff) {
  diff = diff || { k: 1, p: 0 };
  var k = Math.max(1, Math.min(diff.k || 1, TRAY_SIZE - 1));
  var rem = positions.slice(), order = [];
  while (rem.length) {
    var free = rem.filter(function (p) { return isFree(p, rem); });
    var a = pickWeighted(free, rng);
    order.push(a); rem.splice(rem.indexOf(a), 1);
  }
  var pool = shuffle(pairTypes.slice(), rng), pi = 0, open = [], res = [];
  for (var i = 0; i < order.length; i++) {
    var remain = order.length - i;
    var doOpen = open.length === 0 || (open.length < k && remain > open.length && rng() < (diff.p || 0));
    if (doOpen) {
      // açık çiftlerle aynı türü seçme (yoksa oyuncu kolayca eşleştirir)
      var j = pi;
      while (j < pool.length && open.indexOf(pool[j]) >= 0) j++;
      if (j >= pool.length) j = pi;
      var t = pool[j]; pool[j] = pool[pi]; pool[pi] = t; pi++;
      open.push(t); res.push(t);
    } else {
      var c = Math.floor(rng() * open.length);
      res.push(open[c]); open.splice(c, 1);
    }
  }
  return order.map(function (p, i) { return { x: p.x, y: p.y, z: p.z, t: res[i] }; });
}

// Seviyedeki tür havuzu: önce farklı motifler, sonra aynı motifin diğer renkleri.
function typePool(n, rng) {
  var g = [0, 1, 2].map(function (k) { var a = []; for (var m = 0; m < 12; m++) a.push(k * 12 + m); return shuffle(a, rng); });
  return g[0].concat(g[1], g[2]).slice(0, n);
}

function makeDeal(layoutIndex, types, seed, diff) {
  var rng = mulberry32(seed), pos = buildPositions(LAYOUTS[layoutIndex]);
  var pairs = pos.length / 2, nt = Math.min(types, pairs, 36), pool = typePool(nt, rng), pt = [];
  for (var i = 0; i < pairs; i++) pt.push(pool[i % nt]);
  return deal(pos, pt, rng, diff);
}

// Zorluk eğrisi (1.4): ilk iki seviye öğretici, sonra çiftler giderek daha çok iç içe geçer.
function levelDiff(n) {
  if (n <= 2) return { k: 1, p: 0 };
  if (n <= 5) return { k: 2, p: 0.5 };
  if (n <= 12) return { k: 3, p: 0.55 };
  return { k: 3, p: 0.72 };
}
function levelConfig(n) {
  var i = (n - 1) % LAYOUTS.length, round = Math.floor((n - 1) / LAYOUTS.length);
  return { layout: i, types: Math.min(36, LAYOUTS[i].types + (n > 12 ? 2 : 0) + round * 2), seed: n * 7919 + 13,
    diff: levelDiff(n), title: 'Seviye ' + n, sub: LAYOUTS[i].name };
}
function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function trDate(key) { var p = key.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }); }
function dailyConfig(key) {
  var seed = parseInt(key.replace(/-/g, ''), 10), i = 3 + seed % (LAYOUTS.length - 3);
  return { layout: i, types: LAYOUTS[i].types + 2, seed: seed, diff: { k: 3, p: 0.68 }, title: 'Günlük Bulmaca', sub: trDate(key) + ' · ' + LAYOUTS[i].name };
}

window.CB = { MOTIFS: MOTIFS, MOTIF_KEYS: MOTIF_KEYS, MOTIF_INFO: MOTIF_INFO, SUITS: SUITS, suitOf: suitOf, LAYOUTS: LAYOUTS, TRAY_SIZE: TRAY_SIZE, faceSVG: faceSVG, typeOf: typeOf,
  buildPositions: buildPositions, isFree: isFree, blockReason: blockReason, deal: deal, makeDeal: makeDeal, mulberry32: mulberry32, shuffle: shuffle,
  levelConfig: levelConfig, levelDiff: levelDiff, dailyConfig: dailyConfig, dayKey: dayKey, trDate: trDate };
})();
