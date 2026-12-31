/* ═══════════════════════════════════════════════════════════════
   MY LOVE – 2026 WRAPPED ❤️ WELCOME 2027
   Romantic scrapbook · application
   ═══════════════════════════════════════════════════════════════ */
'use strict';

/* Capture the pristine page template BEFORE any mutation (used for
   building self-contained shareable/backup copies later). */
const TEMPLATE = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;

/* ─────────────────────────── helpers ─────────────────────────── */
const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ─────────────────────────── data ─────────────────────────── */
const MONTHS = [
  { key:'january', tag:'new beginnings',  name:'January',  num:'01', empty:'❄️', strip:['❄️','❄️','💙','❄️','✨'],
    line:'Nave saal di shuruaat tere naal hon di soch hi bahut sohni lagdi hai ❤️',
    deco:[{e:'❄️',x:'7%',y:'15%',r:'-14deg',s:'22px'},{e:'❄️',x:'88%',y:'12%',r:'12deg',s:'18px'},{e:'💙',x:'84%',y:'89%',r:'8deg',s:'20px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s2'}]},
  { key:'february', tag:'season of love', name:'February', num:'02', empty:'❤️', strip:['❤️','🌹','💝','❤️','💕'],
    line:'Tu meri zindagi da oh khaas hissa hai jisnu main kade khona nahi chaundi.',
    deco:[{e:'❤️',x:'7%',y:'16%',r:'-12deg',s:'20px'},{e:'🌹',x:'88%',y:'14%',r:'10deg',s:'20px'},{e:'💕',x:'84%',y:'89%',r:'8deg',s:'18px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s3'}]},
  { key:'march', tag:'smiles & sunshine', name:'March', num:'03', empty:'🌸', strip:['🌸','🌷','🌸','🍀','✨'],
    line:'Har din tere naal gall karke mere chehre te muskaan aa jandi hai.',
    deco:[{e:'🌸',x:'7%',y:'15%',r:'-10deg',s:'20px'},{e:'🌷',x:'88%',y:'13%',r:'12deg',s:'20px'},{e:'🍀',x:'84%',y:'89%',r:'8deg',s:'18px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s2'}]},
  { key:'april', tag:'beautiful moments', name:'April', num:'04', empty:'🌼', strip:['🌼','🌈','☁️','🌼','✨'],
    line:'Tere naal bitaaya har pal mere layi ik khoobsurat yaad hai.',
    deco:[{e:'🌼',x:'8%',y:'14%',r:'-10deg',s:'20px'},{e:'🌈',x:'87%',y:'12%',r:'8deg',s:'22px'},{e:'☁️',x:'84%',y:'89%',r:'0deg',s:'20px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s3'}]},
  { key:'may', tag:'always by your side', name:'May', num:'05', empty:'🌻', strip:['🌻','☀️','🌻','🌸','✨'],
    line:'Chahe din changa hove ya maada, main hamesha tere naal khadna chaundi haan.',
    deco:[{e:'🌻',x:'6%',y:'15%',r:'-12deg',s:'22px'},{e:'☀️',x:'88%',y:'12%',r:'10deg',s:'22px'},{e:'🌸',x:'84%',y:'89%',r:'8deg',s:'18px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s2'}]},
  { key:'june', tag:'your smile, my sun', name:'June', num:'06', empty:'☀️', strip:['☀️','🌊','🐚','☀️','✨'],
    line:'Teri muskaan meri har udaasi nu khushi vich badal dindi hai.',
    deco:[{e:'☀️',x:'7%',y:'14%',r:'-10deg',s:'22px'},{e:'🐚',x:'88%',y:'15%',r:'12deg',s:'20px'},{e:'🌊',x:'84%',y:'89%',r:'0deg',s:'20px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s3'}]},
  { key:'july', tag:'hearts near, always', name:'July', num:'07', empty:'🦋', strip:['🦋','💜','🦋','🌼','✨'],
    line:'Dooriyan bhawein hon, par mera dil hamesha tere kol rehnda hai.',
    deco:[{e:'🦋',x:'7%',y:'15%',r:'-12deg',s:'20px'},{e:'🦋',x:'88%',y:'13%',r:'12deg',s:'18px'},{e:'💜',x:'84%',y:'89%',r:'8deg',s:'18px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s2'}]},
  { key:'august', tag:'my favourite feeling', name:'August', num:'08', empty:'🌙', strip:['✨','🌙','⭐','✨','💫'],
    line:'Tu mere layi sirf ik insaan nahi, meri bahut sohni feeling hai.',
    deco:[{e:'🌙',x:'8%',y:'13%',r:'-8deg',s:'22px'},{e:'⭐',x:'88%',y:'12%',r:'12deg',s:'18px'},{e:'✨',x:'84%',y:'89%',r:'0deg',s:'16px',cls:'sparkle s2'},{e:'💫',x:'9%',y:'90%',r:'-10deg',s:'16px'}]},
  { key:'september', tag:'love & laughter', name:'September', num:'09', empty:'🍂', strip:['🍂','🍁','🌾','🍂','✨'],
    line:'Main chaundi haan ke saadi zindagi vich eddan hi pyaar te khushiyan baniyan rehan.',
    deco:[{e:'🍂',x:'7%',y:'15%',r:'-12deg',s:'22px'},{e:'🍁',x:'88%',y:'13%',r:'10deg',s:'20px'},{e:'🌾',x:'84%',y:'89%',r:'6deg',s:'20px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s3'}]},
  { key:'october', tag:'little things, big love', name:'October', num:'10', empty:'🍁', strip:['🍁','🎃','🍁','🌾','✨'],
    line:'Tere naal har chhoti jehi gall vi mere layi khaas ban jandi hai.',
    deco:[{e:'🍁',x:'7%',y:'14%',r:'-12deg',s:'22px'},{e:'🎃',x:'88%',y:'13%',r:'10deg',s:'20px'},{e:'🍁',x:'84%',y:'89%',r:'8deg',s:'18px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s2'}]},
  { key:'november', tag:'dreaming together', name:'November', num:'11', empty:'🕯️', strip:['🕯️','🧸','🍂','☕','✨'],
    line:'Main har aun wale din vich tere naal nave supne dekhna chaundi haan.',
    deco:[{e:'🕯️',x:'7%',y:'15%',r:'-8deg',s:'20px'},{e:'🧸',x:'88%',y:'13%',r:'10deg',s:'22px'},{e:'🍂',x:'84%',y:'89%',r:'8deg',s:'18px'},{e:'✨',x:'9%',y:'90%',r:'-6deg',s:'16px',cls:'sparkle s3'}]},
  { key:'december', tag:'wrapped in memories', name:'December', num:'12', empty:'🎄', strip:['🎄','❄️','🎁','⭐','✨'],
    line:'Eh saal mukk reha hai, par tere naal saadiyan yaadan hamesha mere dil vich rehan giyan ❤️',
    deco:[{e:'🎄',x:'6%',y:'14%',r:'-8deg',s:'24px'},{e:'❄️',x:'88%',y:'12%',r:'12deg',s:'18px'},{e:'🎁',x:'84%',y:'89%',r:'6deg',s:'20px'},{e:'⭐',x:'9%',y:'90%',r:'-10deg',s:'16px'}]}
];
const FINAL_SLOTS = ['memory1', 'memory2', 'memory3'];
const FINAL_MSG = [
  'Main tenu kade vi chhad ke nahi javangi ❤️',
  'Tu mere layi ajj vi khaas hai te aun wale har saal vich vi khaas rahega.',
  'Bas ehi dua hai ke saadi zindagi vich pyaar, bharosa te khushiyan hamesha baniyan rehan.',
  'Happy New Year 2027 My Love ❤️'
];
const FINAL_QUOTE = 'Saal badalde rehnge, waqt badalda rahega, par tere layi mere dil vich pyaar hamesha eddan hi rahega. ❤️';
const DEFAULT_NAMES = { toname: 'To: My Love ❤️', fromname: 'From: Your Love 💌' };
const TOTAL_PAGES = 14; /* 0 cover · 1..12 months · 13 final */

const pageName = i => i === 0 ? 'Cover' : i === 13 ? 'Forever' : MONTHS[i - 1].name;
const monthBySlot = s => MONTHS.find(m => m.key === s);

/* ─────────────────────────── state ─────────────────────────── */
const S = {
  page: -1,
  meta: {},            /* id -> {caption, sentence, rot, fine, scale, x, y} */
  photos: {},         /* id -> {id, blob, name, type, size, ts} */
  urls: {},            /* id -> objectURL */
  memMeta: null,      /* fallback (no storage) */
  memPhotos: null,
  idbOK: false, lsOK: false,
  animating: false,
  pendingSlot: null,
  reduced: false,
  fieldFinal: null, fieldCover: null,
  ed: null
};
try { S.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

const metaOf = id => (S.meta[id] || {});
const monthLine = key => metaOf(key).sentence || monthBySlot(key).line;

/* ─────────────────────────── storage (IndexedDB) ─────────────────────────── */
const DB_NAME = 'mylove2026db';
let _db = null;

function idbOpen() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('no indexedDB'));
    const rq = indexedDB.open(DB_NAME, 1);
    rq.onupgradeneeded = e => {
      const d = e.target.result;
      if (!d.objectStoreNames.contains('photos')) d.createObjectStore('photos', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta', { keyPath: 'id' });
    };
    rq.onsuccess = () => resolve(rq.result);
    rq.onerror = () => reject(rq.error || new Error('idb open failed'));
    rq.onblocked = () => reject(new Error('idb blocked'));
  });
}
function tx(store, mode, fn) {
  return new Promise((resolve, reject) => {
    if (!_db) return reject(new Error('db closed'));
    let result;
    const t = _db.transaction(store, mode);
    const st = t.objectStore(store);
    try { result = fn(st); } catch (err) { return reject(err); }
    t.oncomplete = () => resolve(result && 'result' in result ? result.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('tx aborted'));
  });
}
const idbPut = (store, val) => tx(store, 'readwrite', st => st.put(val));
const idbGet = (store, key) => tx(store, 'readonly', st => st.get(key));
const idbDel = (store, key) => tx(store, 'readwrite', st => st.delete(key));
const idbAll = store => tx(store, 'readonly', st => st.getAll());

/* photo records & meta records (with graceful in-memory fallback) */
async function dbPutMeta(id, patch) {
  const rec = Object.assign({}, metaOf(id), patch, { id });
  S.meta[id] = rec;
  if (S.memMeta) { S.memMeta[id] = rec; return; }
  try { await idbPut('meta', rec); } catch (e) { console.warn(e); }
}
async function dbPutPhoto(rec) {
  S.photos[rec.id] = rec;
  if (S.memPhotos) { S.memPhotos[rec.id] = rec; return; }
  try { await idbPut('photos', rec); } catch (e) { throw e; }
}
async function dbDelPhoto(id) {
  delete S.photos[id];
  if (S.urls[id]) { try { URL.revokeObjectURL(S.urls[id]); } catch (e) {} delete S.urls[id]; }
  if (S.memPhotos) { delete S.memPhotos[id]; return; }
  try { await idbDel('photos', id); } catch (e) { console.warn(e); }
}

async function initStore() {
  try { localStorage.setItem('__love_t', '1'); localStorage.removeItem('__love_t'); S.lsOK = true; } catch (e) { S.lsOK = false; }
  try {
    _db = await idbOpen();
    await idbPut('meta', { id: '__ping', v: 1 });
    const pong = await idbGet('meta', '__ping');
    await idbDel('meta', '__ping');
    if (!pong) throw new Error('idb test failed');
    S.idbOK = true;
  } catch (e) {
    S.idbOK = false;
    console.warn('IndexedDB unavailable:', e && e.message);
  }
  if (S.idbOK) {
    try {
      const metas = await idbAll('meta') || [];
      metas.forEach(m => { if (m.id !== '__ping') S.meta[m.id] = m; });
      const phs = await idbAll('photos') || [];
      phs.forEach(p => { S.photos[p.id] = p; S.urls[p.id] = URL.createObjectURL(p.blob); });
    } catch (e) { console.warn(e); }
  } else {
    S.memMeta = {}; S.memPhotos = {};
  }
  if (!S.idbOK && !S.lsOK) {
    /* fully ephemeral session */
  }
}

/* auto-save indicator */
let _saveT = null;
function saveMeta(id, patch) {
  dbPutMeta(id, patch).then(() => {}).catch(e => console.warn(e));
  const chip = $('#saveChip');
  chip.textContent = '…saving';
  chip.classList.add('show', 'busy');
  clearTimeout(_saveT);
  _saveT = setTimeout(() => {
    chip.textContent = '✓ saved';
    chip.classList.remove('busy');
    setTimeout(() => chip.classList.remove('show'), 1800);
  }, 550);
}

/* ─────────────────────────── photo transforms ─────────────────────────── */
function applyTransform(img, W, H, iw, ih, m) {
  const rot = (m.rot || 0) + (m.fine || 0);
  const quarter = ((m.rot || 0) % 180) !== 0;
  let cover = Math.max(W / iw, H / ih);
  if (quarter) cover = Math.max(cover, W / ih, H / iw);   /* stay covered when rotated 90° */
  if (Math.abs(m.fine || 0) > 2) cover *= 1.18;           /* safety for tilt */
  const k = cover * (m.scale || 1);
  const w = iw * k, h = ih * k;
  img.style.width = w + 'px';
  img.style.height = h + 'px';
  img.style.marginLeft = ((W - w) / 2 + (m.x || 0) * W) + 'px';
  img.style.marginTop = ((H - h) / 2 + (m.y || 0) * W) + 'px';
  img.style.transform = 'rotate(' + rot + 'deg)';
}
function fitPhoto(img) {
  const frame = img.parentElement;
  if (!frame) return;
  const W = frame.clientWidth, H = frame.clientHeight;
  if (!W || !H || !img.naturalWidth) return;
  applyTransform(img, W, H, img.naturalWidth, img.naturalHeight, metaOf(img.dataset.slot));
}
function refitPage(root) {
  $$('.photo', root).forEach(fitPhoto);
}

/* ─────────────────────────── rendering ─────────────────────────── */
function decoHTML(m) {
  return m.deco.map(d =>
    '<span class="deco ' + (d.cls || 'floaty') + '" style="left:' + d.x + ';top:' + d.y + ';font-size:' + d.s + ';--r:' + d.r + '">' + d.e + '</span>'
  ).join('');
}

function photoCardHTML(slot, opts) {
  const st = !!opts.static;
  const rec = S.photos[slot];
  const meta = metaOf(slot);
  const m = monthBySlot(slot);
  const label = m ? (m.key + '.jpg') : (slot + '.jpg');
  const cap = meta.caption || '';
  let inner;
  if (rec) {
    const actions = st ? '' :
      '<div class="photo-actions">' +
        '<button type="button" data-action="editphoto" data-slot="' + slot + '">✏️ Edit</button>' +
        '<button type="button" data-action="replacephoto" data-slot="' + slot + '" title="Replace">🔁</button>' +
        '<button type="button" data-action="deletephoto" data-slot="' + slot + '" title="Delete">🗑</button>' +
      '</div>';
    inner =
      '<img class="photo" data-slot="' + slot + '" src="' + S.urls[slot] + '" alt="Our memory photo">' + actions;
  } else if (st) {
    inner =
      '<div class="pframe-empty">' +
        '<span class="pt3">' + (opts.emptyEmoji || '📷') + '</span>' +
        '<span class="pt2">photo coming soon ✨</span>' +
      '</div>';
  } else {
    inner =
      '<div class="pframe-empty" data-action="upload" data-slot="' + slot + '">' +
        '<span class="cam">📷</span>' +
        '<span class="pt1">Add Photo</span>' +
        '<span class="pt2">' + esc(label) + ' · tap to upload</span>' +
      '</div>';
  }
  const capEl = st
    ? '<div class="cap-text">' + (esc(cap) || '') + '</div>'
    : '<input class="caption" data-slot="' + slot + '" placeholder="write a caption…" value="' + esc(cap) + '" maxlength="80" aria-label="Photo caption">';
  return (
    '<figure class="polaroid' + (opts.tiltB ? ' tilt-b' : '') + (!rec ? ' empty' : '') + '" data-slot="' + slot + '">' +
      (rec ? '<span class="ptape tp1"></span><span class="ptape tp2"></span>' : '') +
      '<div class="pframe">' + inner + '</div>' +
      '<figcaption class="capwrap">' + capEl + '</figcaption>' +
    '</figure>'
  );
}

function renderMonth(i, opts) {
  opts = opts || {};
  const st = !!opts.static;
  const m = MONTHS[i];
  const line = esc(monthLine(m.key));
  const lineBlock = st
    ? '<p class="love-line">' + line + '</p>'
    : '<p class="love-line" data-key="' + m.key + '">' + line + '</p>' +
      '<span class="note-actions">' +
        '<button type="button" data-action="editline" data-key="' + m.key + '" title="Edit this message">✏️</button>' +
        '<button type="button" data-action="resetline" data-key="' + m.key + '" title="Restore original">↺</button>' +
      '</span>';
  const el = document.createElement('section');
  el.className = 'page page-month th-' + m.key.slice(0, 3);
  el.dataset.idx = String(i + 1);
  el.innerHTML =
    '<div class="corner-tape t1"></div><div class="corner-tape t2"></div>' +
    decoHTML(m) +
    '<header class="m-head">' +
      '<div class="m-num">' + m.num + '</div>' +
      '<h2 class="m-name">' + m.name + '</h2>' +
      '<div class="m-sub">✦ ' + esc(m.tag) + ' ✦</div>' +
    '</header>' +
    '<div class="love-note"><span class="quote-mark">❝</span>' + lineBlock + '</div>' +
    photoCardHTML(m.key, opts) +
    '<div class="m-stickers">' + m.strip.map(e => '<span>' + e + '</span>').join('') + '</div>';
  return el;
}

function renderCover(opts) {
  opts = opts || {};
  const st = !!opts.static;
  const names = id => esc(metaOf(id).text || DEFAULT_NAMES[id]);
  const nameEl = id => st
    ? '<p>' + names(id) + '</p>'
    : '<p class="editable" data-edit="' + id + '" contenteditable="true" spellcheck="false" title="tap to edit">' + names(id) + '</p>';
  const el = document.createElement('section');
  el.className = 'page coverpage';
  el.dataset.idx = '0';
  el.innerHTML =
    '<div class="cover-lace top"></div><div class="cover-lace bottom"></div>' +
    '<div class="corner-tape t1"></div><div class="corner-tape t2"></div>' +
    '<span class="deco floaty" style="left:6%;top:19%;font-size:24px;--r:-12deg">❤️</span>' +
    '<span class="deco floaty" style="right:6%;left:auto;top:22%;font-size:22px;--r:10deg">🌸</span>' +
    '<span class="deco sparkle s2" style="left:7%;top:58%;font-size:14px;--r:0deg">✨</span>' +
    '<span class="deco sparkle" style="right:7%;left:auto;top:62%;font-size:14px;--r:0deg">✨</span>' +
    '<p class="cover-eyebrow">Our Beautiful Memories</p>' +
    '<h1 class="cover-big">My Love</h1>' +
    '<div class="cover-ribbon">2026 Wrapped ❤️ Welcome 2027</div>' +
    '<div class="cover-names">' + nameEl('toname') + nameEl('fromname') + '</div>' +
    '<div class="cover-heartline">💘</div>' +
    (st ? '' : '<button class="btn-primary" type="button" data-action="startbook">Start Our Journey ❯</button>') +
    '<p class="cover-tip">one month, one memory, one photo — all of 2026 ✨</p>' +
    '<div class="cover-flourish">❦ ─── ♥ ─── ❦</div>';
  return el;
}

function renderFinal(opts) {
  opts = opts || {};
  const st = !!opts.static;
  const el = document.createElement('section');
  el.className = 'page finalpage';
  el.dataset.idx = '13';
  el.innerHTML =
    '<canvas class="finalCanvas" aria-hidden="true"></canvas>' +
    '<div class="final-inner">' +
      '<h2 class="final-title">Our Forever</h2>' +
      '<div class="final-hero">' +
        '<svg viewBox="0 0 32 29.6" aria-hidden="true"><path class="fh-path" d="M23.6,0c-3.4,0-6.3,2.1-7.6,5.1C14.7,2.1,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.5-9.3,16-11.8,16-21.2C32,3.8,28.2,0,23.6,0z"/></svg>' +
        '<div class="fh-year">2027</div>' +
      '</div>' +
      '<h3 class="best-title">Our Best Moments of 2026 ✨</h3>' +
      '<div class="best-row">' +
        FINAL_SLOTS.map((s, i) => photoCardHTML(s, { static: st, tiltB: i === 1, emptyEmoji: '✨' })).join('') +
      '</div>' +
      '<div class="final-card">' +
        '<div class="final-msg">' +
          FINAL_MSG.map((t, i) => '<p class="' + (i === 3 ? 'final-hny' : '') + '">' + esc(t) + '</p>').join('') +
        '</div>' +
        '<p class="final-quote">❝ ' + esc(FINAL_QUOTE) + ' ❞</p>' +
      '</div>' +
      (st ? '' : '<button class="btn-primary" type="button" data-action="goto" data-idx="0">♥ Back to the Start</button>') +
    '</div>';
  return el;
}

function renderPage(idx, opts) {
  if (idx === 0) return renderCover(opts);
  if (idx === 13) return renderFinal(opts);
  return renderMonth(idx - 1, opts);
}

/* mount the freshly built page into the host (display mode) */
function mount(node, idx) {
  const host = $('#pageHost');
  Array.prototype.slice.call(host.children).forEach(ch => {
    if (!ch.classList.contains('ghost') && !ch.classList.contains('ghost-b')) ch.remove();
  });
  host.appendChild(node);
  $$('.photo', node).forEach(img => {
    if (img.complete && img.naturalWidth) fitPhoto(img);
    else img.addEventListener('load', () => fitPhoto(img), { once: true });
  });
  if (idx === 13) {
    S.fieldFinal = new Particles($('.finalCanvas', node), { hearts: 12, stars: 26, dark: true, small: true });
    if (!S.reduced) S.fieldFinal.start(); else S.fieldFinal.drawOnce();
  }
}

/* ─────────────────────────── navigation ─────────────────────────── */
function goTo(idx, opts) {
  opts = opts || {};
  idx = clamp(idx, 0, TOTAL_PAGES - 1);
  if (S.animating) return;
  if (idx === S.page && !opts.force) return;
  const dir = opts.dir != null ? opts.dir : (idx > S.page ? 1 : -1);
  const host = $('#pageHost');
  const old = host.firstElementChild;
  if (S.fieldFinal) { S.fieldFinal.stop(); S.fieldFinal = null; }

  const finish = () => {
    const node = renderPage(idx);
    mount(node, idx);
    if (!S.reduced && !opts.instant) {
      node.classList.add(dir > 0 ? 'flip-in-next' : 'flip-in-prev');
      setTimeout(() => node.classList.remove('flip-in-next', 'flip-in-prev'), 540);
    }
    S.page = idx;
    updateChrome();
  };

  const canFlip = old && !S.reduced && !opts.instant && !old.querySelector('canvas');
  if (canFlip) {
    S.animating = true;
    const ghost = old.cloneNode(true);
    ghost.classList.add(dir > 0 ? 'ghost' : 'ghost-b');
    ghost.scrollTop = old.scrollTop;
    host.appendChild(ghost);
    setTimeout(() => ghost.remove(), 560);
    setTimeout(() => { S.animating = false; }, 500);
    setTimeout(finish, 110);          /* let the fold start, then swap underneath */
  } else {
    finish();
  }
}
function mountPageOnly(idx) { mount(renderPage(idx), idx); updateChrome(); }

function updateChrome() {
  const i = S.page;
  $('#prevBtn').disabled = i === 0;
  $('#nextBtn').disabled = i === 13;
  /* hide the dead-end buttons entirely instead of showing a dimmed affordance */
  $('#prevBtn').style.visibility = i === 0 ? 'hidden' : 'visible';
  $('#nextBtn').style.visibility = i === 13 ? 'hidden' : 'visible';
  $('#prevLabel').textContent = i === 0 ? '' : pageName(i - 1);
  $('#nextLabel').textContent = i === 13 ? '' : pageName(i + 1);
  $('#pageLabel').textContent = i === 0 ? '✿ our cover' : i === 13 ? 'forever & always ✨' : pageName(i) + ' 2026';
  $$('#timeline .tl-btn').forEach(b => b.classList.toggle('cur', +b.dataset.idx === i));
}

function renderCurrent() { if (S.page >= 0) mountPageOnly(S.page); }

function buildTimeline() {
  const tl = $('#timeline');
  let html = '<button class="tl-btn tl-heart" type="button" data-idx="0" title="Cover" aria-label="Cover">♥</button>';
  MONTHS.forEach((m, i) => {
    html += '<button class="tl-btn" type="button" data-idx="' + (i + 1) + '" title="' + m.name + '" aria-label="' + m.name + '">' + (i + 1) + '</button>';
  });
  html += '<button class="tl-btn tl-star" type="button" data-idx="13" title="Final page" aria-label="Final page">✨</button>';
  tl.innerHTML = html;
  tl.addEventListener('click', e => {
    const b = e.target.closest('.tl-btn');
    if (b) goTo(+b.dataset.idx);
  });
}

/* ─────────────────────────── photo upload ─────────────────────────── */
function askUpload(slot) {
  S.pendingSlot = slot;
  const inp = $('#fileInput');
  inp.value = '';
  inp.onchange = e => { handleFiles(e.target.files); inp.onchange = null; };
  inp.click();
}

function loadImage(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('decode failed'));
    im.src = url;
  });
}

async function handleFiles(files) {
  const slot = S.pendingSlot;
  if (!slot) return;
  try {
    if (!files || !files.length) return;
    const f = files[0];
    if (!f.type || !/^image\//.test(f.type)) { toast('Please choose an image 📷', 'err'); return; }
    if (f.size > 15 * 1024 * 1024) { toast('Photo is too large (over 15 MB) — please pick a smaller one', 'err'); return; }
    const testURL = URL.createObjectURL(f);
    try { await loadImage(testURL); } finally { URL.revokeObjectURL(testURL); }
    await dbPutPhoto({ id: slot, blob: f, name: f.name || (slot + '.jpg'), type: f.type, size: f.size, ts: Date.now() });
    if (!S.urls[slot]) S.urls[slot] = URL.createObjectURL(f);
    else { /* refresh url */ try { URL.revokeObjectURL(S.urls[slot]); } catch (e) {} S.urls[slot] = URL.createObjectURL(f); }
    saveMeta(slot, { rot: 0, fine: 0, scale: 1, x: 0, y: 0 });
    toast('Photo added with love ✓');
    renderCurrent();
  } catch (err) {
    console.error(err);
    toast('Could not load that photo 😢 (try JPG or PNG)', 'err');
  }
}

async function deletePhotoFlow(slot) {
  const yes = await confirmDialog('Remove this photo? 💔');
  if (!yes) return;
  await dbDelPhoto(slot);
  const m = metaOf(slot);
  saveMeta(slot, { rot: 0, fine: 0, scale: 1, x: 0, y: 0 });
  toast('Photo removed');
  renderCurrent();
}

/* ─────────────────────────── photo editor ─────────────────────────── */
function openEditor(slot) {
  const rec = S.photos[slot];
  if (!rec) return;
  const m = metaOf(slot);
  S.ed = { slot, rot: m.rot || 0, fine: m.fine || 0, scale: m.scale || 1, x: m.x || 0, y: m.y || 0, drag: null, hint: true };
  $('#edName').textContent = monthBySlot(slot) ? monthBySlot(slot).name + ' 2026' : 'Best Moment';
  const img = $('#edImg');
  img.src = S.urls[slot];
  $('#edZoom').value = String(Math.round((S.ed.scale) * 100));
  $('#edZoomVal').textContent = S.ed.scale.toFixed(1) + '×';
  $('#edTilt').value = String(S.ed.fine);
  $('#edTiltVal').textContent = S.ed.fine + '°';
  $('#edHint').classList.remove('hide');
  const apply = () => {
    const frame = $('#edFrame');
    const W = frame.clientWidth, H = frame.clientHeight;
    if (!W || !img.naturalWidth) return;
    applyTransform(img, W, H, img.naturalWidth, img.naturalHeight, S.ed);
  };
  if (img.complete && img.naturalWidth) apply();
  img.addEventListener('load', apply, { once: true });
  S.edApply = apply;
  showModal('#editorModal');
}

function edChanged() {
  $('#edZoomVal').textContent = S.ed.scale.toFixed(1) + '×';
  $('#edTiltVal').textContent = Math.round(S.ed.fine) + '°';
  S.edApply();
}

function saveEditor() {
  if (!S.ed) return;
  const frame = $('#edFrame');
  const W = frame.clientWidth || 1;
  saveMeta(S.ed.slot, {
    rot: S.ed.rot, fine: S.ed.fine, scale: S.ed.scale,
    x: S.ed.x, y: S.ed.y
  });
  S.ed = null;
  hideModal('#editorModal');
  renderCurrent();
}

function wireEditor() {
  const frame = $('#edFrame');
  $('#edRotL').addEventListener('click', () => { S.ed.rot = ((S.ed.rot + 270) % 360); edChanged(); });
  $('#edRotR').addEventListener('click', () => { S.ed.rot = ((S.ed.rot + 90) % 360); edChanged(); });
  $('#edReset').addEventListener('click', () => {
    Object.assign(S.ed, { rot: 0, fine: 0, scale: 1, x: 0, y: 0 });
    $('#edZoom').value = '100'; $('#edTilt').value = '0';
    edChanged();
  });
  $('#edZoom').addEventListener('input', e => { S.ed.scale = clamp(+e.target.value / 100, 1, 3.2); edChanged(); });
  $('#edTilt').addEventListener('input', e => { S.ed.fine = clamp(+e.target.value, -25, 25); edChanged(); });
  $('#edDone').addEventListener('click', saveEditor);
  $('#edClose').addEventListener('click', saveEditor);
  $('#edReplace').addEventListener('click', () => { const slot = S.ed.slot; S.ed = null; hideModal('#editorModal'); askUpload(slot); });
  $('#edDelete').addEventListener('click', async () => { const slot = S.ed.slot; S.ed = null; hideModal('#editorModal'); await deletePhotoFlow(slot); });

  const onDown = e => {
    if (!S.ed) return;
    e.preventDefault();
    S.ed.drag = { px: e.clientX, py: e.clientY, x: S.ed.x, y: S.ed.y, W: frame.clientWidth };
    frame.setPointerCapture && frame.setPointerCapture(e.pointerId);
    if (S.ed.hint) { S.ed.hint = false; $('#edHint').classList.add('hide'); }
  };
  const onMove = e => {
    if (!S.ed || !S.ed.drag) return;
    e.preventDefault();
    const d = S.ed.drag;
    S.ed.x = clamp(d.x + (e.clientX - d.px) / d.W, -2, 2);
    S.ed.y = clamp(d.y + (e.clientY - d.py) / d.W, -2, 2);
    S.edApply();
  };
  const onUp = () => { if (S.ed) S.ed.drag = null; };
  frame.addEventListener('pointerdown', onDown);
  frame.addEventListener('pointermove', onMove);
  frame.addEventListener('pointerup', onUp);
  frame.addEventListener('pointercancel', onUp);
}

/* ─────────────────────────── text editing ─────────────────────────── */
function startEditLine(key) {
  const host = $('#pageHost');
  const p = host.querySelector('.love-line[data-key="' + key + '"]');
  if (!p) return;
  const ta = document.createElement('textarea');
  ta.className = 'love-line-edit';
  ta.value = monthLine(key);
  ta.rows = 3;
  ta.setAttribute('aria-label', 'Edit message');
  p.replaceWith(ta);
  const done = document.createElement('button');
  done.type = 'button';
  done.className = 'note-done';
  done.textContent = '✓ done';
  done.addEventListener('click', commit);
  ta.parentElement.appendChild(done);
  function commit() {
    const v = ta.value.trim();
    saveMeta(key, { sentence: v || monthBySlot(key).line });
    renderCurrent();
  }
  ta.addEventListener('blur', () => setTimeout(() => { if (document.body.contains(ta)) commit(); }, 120));
  ta.focus();
  ta.select();
}

/* contenteditable cover names (saved on blur / Enter) */
function wireEditableNames() {
  $('#pageHost').addEventListener('focusout', e => {
    const el = e.target.closest ? e.target.closest('.editable') : null;
    if (!el) return;
    const id = el.dataset.edit;
    const v = el.textContent.trim().slice(0, 60);
    saveMeta(id, { text: v || DEFAULT_NAMES[id] });
    if (!v) el.textContent = DEFAULT_NAMES[id];
  });
  $('#pageHost').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('editable')) {
      e.preventDefault();
      e.target.blur();
    }
  });
}

/* ─────────────────────────── exports ─────────────────────────── */
async function renderExportNode(idx) {
  const node = renderPage(idx, { static: true });
  node.classList.add('export-mode');
  const stage = $('#exportStage');
  stage.innerHTML = '';
  stage.appendChild(node);
  if (idx === 13) {
    /* static frame for the particle canvas */
    const cv = $('canvas', node);
    if (cv) { const f = new Particles(cv, { hearts: 10, stars: 22, dark: true, small: true }); f.resize(); f.drawOnce(); }
  }
  try { await document.fonts.ready; } catch (e) {}
  const imgs = $$('img', node);
  await Promise.all(imgs.map(im => (im.complete && im.naturalWidth) ? 1 : new Promise(r => { im.onload = r; im.onerror = r; })));
  imgs.forEach(fitPhoto);
  return node;
}

async function exportPDF() {
  closeMore();
  if (!window.html2canvas || !window.jspdf) { toast('PDF tools are still loading — please try again in a second', 'err'); return; }
  const t = stickyToast('Making your PDF… 0 / ' + TOTAL_PAGES);
  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true, orientation: 'portrait' });
    for (let i = 0; i < TOTAL_PAGES; i++) {
      t.textContent = 'Making your PDF… ' + (i + 1) + ' / ' + TOTAL_PAGES;
      const node = await renderExportNode(i);
      const canvas = await window.html2canvas(node, { scale: 2, backgroundColor: '#ffffff', logging: false, useCORS: true, width: 794, height: 1123, windowWidth: 600 });
      if (i > 0) pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
      $('#exportStage').innerHTML = '';
      await new Promise(r => setTimeout(r, 30));
    }
    pdf.save('My-Love-2026-Scrapbook.pdf');
    t.remove();
    toast('PDF saved ✓ — check your downloads');
  } catch (err) {
    console.error(err);
    t.remove();
    toast('PDF failed: ' + (err && err.message ? err.message : 'unknown error'), 'err');
  }
}

async function exportPageImage(fmt) {
  closeMore();
  if (!window.html2canvas) { toast('Image tools still loading — try again in a second', 'err'); return; }
  try {
    toast('Saving this page…');
    const node = await renderExportNode(S.page);
    const canvas = await window.html2canvas(node, { scale: 2, backgroundColor: '#ffffff', logging: false, useCORS: true, width: 794, height: 1123, windowWidth: 600 });
    $('#exportStage').innerHTML = '';
    const name = 'My-Love-2026-' + pageName(S.page).replace(/[^A-Za-z]/g, '') + '.' + fmt;
    canvas.toBlob(b => {
      if (!b) { toast('Could not save image 😢', 'err'); return; }
      downloadBlob(b, name);
      toast('Saved ' + name + ' ✓');
    }, fmt === 'png' ? 'image/png' : 'image/jpeg', 0.95);
  } catch (err) {
    console.error(err);
    toast('Export failed: ' + (err && err.message ? err.message : 'unknown'), 'err');
  }
}

function downloadBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

function blobToDataURL(blob) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => rej(fr.error);
    fr.readAsDataURL(blob);
  });
}

async function collectShareData() {
  const photos = [];
  for (const slot of Object.keys(S.photos)) {
    const rec = S.photos[slot];
    try {
      photos.push({ id: slot, name: rec.name || '', type: rec.type || 'image/jpeg', dataUrl: await blobToDataURL(rec.blob) });
    } catch (e) { console.warn('skip photo', slot, e); }
  }
  const meta = Object.keys(S.meta).map(id => Object.assign({ id }, S.meta[id]));
  return { v: 1, photos, meta };
}

async function buildShareHTML() {
  const seed = await collectShareData();
  /* every “<” becomes \u003c so the JSON can never break out of the script */
  const json = JSON.stringify(seed).replace(/</g, '\\u003c');
  let tpl = TEMPLATE;
  /* strip any previous embedded seed (regex built from pieces so it can
     never match its own source code inside the app script) */
  const stripRe = new RegExp('<scr' + 'ipt id="seed-data">[\\s\\S]*?</scr' + 'ipt>', 'g');
  tpl = tpl.replace(stripRe, '');
  const tag = '<scr' + 'ipt id="seed-data">window.__SEED__=' + json + ';</scr' + 'ipt>';
  /* insert before the LAST body-close tag (library strings contain earlier ones) */
  const i = tpl.lastIndexOf('</b' + 'ody>');
  return i === -1 ? (tpl + tag) : (tpl.slice(0, i) + tag + tpl.slice(i));
}

async function buildShareFile() {
  const html = await buildShareHTML();
  return { file: new File([html], 'My-Love-2026-Scrapbook.html', { type: 'text/html' }), bytes: html.length };
}

async function shareViaApps() {
  try {
    toast('Preparing your scrapbook file…');
    const { file } = await buildShareFile();
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'My Love – 2026 Wrapped ❤️', text: 'Our beautiful memories of 2026 💌' });
    } else {
      downloadBlob(file, file.name);
      toast('Sharing not supported here — file downloaded instead ✓');
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    console.error(err);
    toast('Could not share: ' + (err && err.message ? err.message : 'unknown'), 'err');
  }
}

async function shareBackup() {
  try {
    toast('Building your backup…');
    const { file, bytes } = await buildShareFile();
    downloadBlob(file, file.name);
    toast('Backup saved ✓ (' + (bytes / 1024 / 1024).toFixed(1) + ' MB)');
  } catch (err) {
    console.error(err);
    toast('Backup failed 😢', 'err');
  }
}

async function copyLink() {
  const url = location.href;
  if (!/^https?:/.test(url)) {
    toast('This is a local file — host it first (see Help)', 'err');
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('Link copied ✓');
  } catch (e) {
    toast('Could not copy — long-press the address bar instead', 'err');
  }
}

async function openShare() {
  closeMore();
  const n = Object.keys(S.photos).length;
  const bytes = Object.values(S.photos).reduce((a, r) => a + (r.blob ? r.blob.size : 0), 0);
  const mb = ((bytes * 1.37) / 1024 / 1024);
  $('#shareSizeNote').textContent = n
    ? n + ' photo' + (n > 1 ? 's' : '') + ' + your messages inside · ≈ ' + (mb < 1 ? (Math.max(0.1, mb)).toFixed(1) : mb.toFixed(1)) + ' MB'
    : 'your photos and messages will be packed inside';
  showModal('#shareModal');
}

/* ─────────────────────────── music (Web Audio) ─────────────────────────── */
const NOTE_RELS = { C: -9, 'C#': -8, D: -7, 'D#': -6, E: -5, F: -4, 'F#': -3, G: -2, 'G#': -1, A: 0, 'A#': 1, B: 2 };
function noteFreq(name) {
  const m = /^([A-G]#?)(\d)$/.exec(name);
  if (!m) return 440;
  return 440 * Math.pow(2, (NOTE_RELS[m[1]] + (parseInt(m[2], 10) - 4) * 12) / 12);
}
/* 8 bars · D major · gentle canon-like loop */
const MUSIC_BARS = [
  { ch: ['D4', 'F#4', 'A4'], bass: 'D3', mel: [['F#5', 0, 2], ['A5', 2, 1], ['F#5', 3, 1]] },
  { ch: ['A3', 'C#4', 'E4'], bass: 'A2', mel: [['E5', 0, 2], ['C#5', 2, 1.5], ['E5', 3.5, .5]] },
  { ch: ['B3', 'D4', 'F#4'], bass: 'B2', mel: [['D5', 0, 2], ['B4', 2, 1], ['D5', 3, 1]] },
  { ch: ['F#3', 'A3', 'C#4'], bass: 'F#2', mel: [['C#5', 0, 2], ['A4', 2, 1], ['C#5', 3, 1]] },
  { ch: ['G3', 'B3', 'D4'], bass: 'G2', mel: [['B4', 0, 2], ['D5', 2, 1], ['G5', 3, 1]] },
  { ch: ['D4', 'F#4', 'A4'], bass: 'D3', mel: [['A5', 0, 2], ['F#5', 2, 1], ['D5', 3, 1]] },
  { ch: ['G3', 'B3', 'D4'], bass: 'G2', mel: [['G5', 0, 2], ['B4', 2, 1], ['D5', 3, 1]] },
  { ch: ['A3', 'C#4', 'E4'], bass: 'A2', mel: [['E5', 0, 1], ['F#5', 1, 1], ['A5', 2, 2]] }
];

const Music = {
  ctx: null, master: null, playing: false, muted: false, volume: .65,
  timer: null, nextBar: 0, barT0: 0, beat: 60 / 63, barLen: 0,

  ensureCtx() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.volume;
    /* simple reverb */
    const conv = this.ctx.createConvolver();
    const len = Math.floor(this.ctx.sampleRate * 2.2);
    const buf = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6) * .5;
    }
    conv.buffer = buf;
    this.wet = this.ctx.createGain(); this.wet.gain.value = .35;
    this.dry = this.ctx.createGain(); this.dry.gain.value = .85;
    this.bus = this.ctx.createGain(); this.bus.gain.value = 1;
    this.bus.connect(this.dry); this.dry.connect(this.master);
    this.bus.connect(conv); conv.connect(this.wet); this.wet.connect(this.master);
    this.master.connect(this.ctx.destination);
    this.barLen = this.beat * 4;
  },
  pluck(freq, t, dur, vol, type) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    o.type = type || 'triangle'; o.frequency.value = freq;
    f.type = 'lowpass'; f.frequency.value = 1900;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0004, t + dur);
    o.connect(f); f.connect(g); g.connect(this.bus);
    o.start(t); o.stop(t + dur + .05);
  },
  bell(freq, t, vol) {
    const mk = (mul, v) => {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.value = freq * mul;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + .015);
      g.gain.exponentialRampToValueAtTime(.0003, t + 1.9);
      o.connect(g); g.connect(this.bus);
      o.start(t); o.stop(t + 2);
    };
    mk(1, vol); mk(2, vol * .28); mk(3.01, vol * .07);
  },
  bass(freq, t) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    o.type = 'sine'; o.frequency.value = freq;
    f.type = 'lowpass'; f.frequency.value = 300;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.16, t + .04);
    g.gain.exponentialRampToValueAtTime(.0005, t + this.barLen * .96);
    o.connect(f); f.connect(g); g.connect(this.bus);
    o.start(t); o.stop(t + this.barLen);
  },
  scheduleBar(barIdx, t0) {
    const bar = MUSIC_BARS[barIdx % 8];
    const pat = [0, 2, 1, 2, 0, 2, 1, 2]; /* broken-chord arpeggio, eighth notes */
    for (let i = 0; i < 8; i++) {
      this.pluck(noteFreq(bar.ch[pat[i]]), t0 + i * this.beat / 2, 1.1, .045);
    }
    this.bass(noteFreq(bar.bass), t0);
    bar.mel.forEach(([n, beat, dur]) => this.bell(noteFreq(n), t0 + beat * this.beat, .12 + .05 * (dur >= 1.5 ? 1 : 0)));
  },
  tick() {
    const ahead = this.ctx.currentTime + 1.2;
    while (this.barT0 + this.nextBar * this.barLen < ahead) {
      this.scheduleBar(this.nextBar, this.barT0 + this.nextBar * this.barLen);
      this.nextBar++;
    }
  },
  play() {
    this.ensureCtx();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    if (this.playing) return;
    this.playing = true;
    this.barT0 = this.ctx.currentTime + .08;
    this.nextBar = 0;
    this.tick();
    this.timer = setInterval(() => this.tick(), 300);
    $('#musicPlay').textContent = '❚❚';
  },
  pause() {
    if (!this.playing) return;
    this.playing = false;
    clearInterval(this.timer); this.timer = null;
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend();
    $('#musicPlay').textContent = '▶';
  },
  toggle() { this.playing ? this.pause() : this.play(); },
  setVolume(v) { this.volume = v; if (this.master && !this.muted) this.master.gain.value = v; },
  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : this.volume;
    $('#musicMute').textContent = m ? '🔇' : '🔊';
  }
};

/* ─────────────────────────── particles ─────────────────────────── */
const HEART_COLORS = ['#ff5b7f', '#ff8fb1', '#c084fc', '#7dd3fc', '#ffd166', '#ff6b6b', '#f0a6ca'];

class Particles {
  constructor(cv, opts) {
    this.cv = cv; this.opts = opts || {};
    this.ctx = cv.getContext('2d');
    this.run = false; this.raf = 0;
    this._resize = () => this.resize();
    window.addEventListener('resize', this._resize);
    this.resize();
    this.seed();
  }
  resize() {
    if (!this.cv.isConnected && !this.opts.export) return;
    const r = this.cv.getBoundingClientRect();
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.cv.width = Math.floor(this.w * dpr);
    this.cv.height = Math.floor(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  seed() {
    const n = this.opts.hearts != null ? this.opts.hearts : 22;
    this.hearts = [];
    for (let i = 0; i < n; i++) this.hearts.push(this.mkHeart(true));
    this.stars = [];
    const sn = this.opts.stars != null ? this.opts.stars : 44;
    for (let i = 0; i < sn; i++) this.stars.push({ x: Math.random() * this.w, y: Math.random() * this.h, r: Math.random() * 1.7 + .4, p: Math.random() * Math.PI * 2, s: Math.random() * .05 + .015 });
  }
  mkHeart(any) {
    const small = !!this.opts.small;
    return {
      x: Math.random() * this.w,
      y: any ? Math.random() * this.h : this.h + 24,
      s: small ? Math.random() * 10 + 5 : Math.random() * 15 + 7,
      vy: -(Math.random() * .32 + .14),
      sway: Math.random() * 26 + 8,
      p: Math.random() * Math.PI * 2,
      a: small ? Math.random() * .34 + .18 : Math.random() * .5 + .28,
      c: pick(HEART_COLORS)
    };
  }
  start() {
    if (this.run) return;
    this.run = true;
    const loop = () => { if (!this.run) return; this.drawOnce(); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }
  stop() {
    this.run = false;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this._resize);
  }
  drawOnce() {
    const c = this.ctx;
    c.clearRect(0, 0, this.w, this.h);
    /* stars */
    for (const s of this.stars) {
      s.p += s.s;
      const al = .18 + .6 * (Math.sin(s.p) * .5 + .5);
      c.globalAlpha = al;
      c.fillStyle = '#fff7fb';
      c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;
    /* hearts */
    for (let i = 0; i < this.hearts.length; i++) {
      const h = this.hearts[i];
      h.y += h.vy;
      h.p += .012;
      if (h.y < -30) this.hearts[i] = this.mkHeart(false);
      const x = h.x + Math.sin(h.p) * h.sway * .35;
      drawHeart(c, x, h.y, h.s, h.c, h.a * (this.opts.dark ? 1.15 : 1));
    }
  }
}
function drawHeart(ctx, x, y, s, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(0, -s * .25);
  ctx.bezierCurveTo(s * .5, -s * .85, s * 1.05, s * .05, 0, s * .75);
  ctx.bezierCurveTo(-s * 1.05, s * .05, -s * .5, -s * .85, 0, -s * .25);
  ctx.fill();
  ctx.restore();
}

/* ─────────────────────────── UI helpers ─────────────────────────── */
function toast(msg, type, opts) {
  const t = document.createElement('div');
  t.className = 'toast' + (type === 'err' ? ' err' : '');
  t.textContent = msg;
  $('#toasts').appendChild(t);
  if (!(opts && opts.sticky)) setTimeout(() => { t.classList.add('bye'); setTimeout(() => t.remove(), 350); }, 2600);
  return t;
}
const stickyToast = msg => toast(msg, null, { sticky: true });

function confirmDialog(text) {
  return new Promise(resolve => {
    $('#confirmText').textContent = text;
    const m = $('#confirmModal');
    m.hidden = false;
    const done = v => { m.hidden = true; yes.onclick = null; no.onclick = null; resolve(v); };
    const yes = $('#confirmYes'), no = $('#confirmNo');
    yes.onclick = () => done(true);
    no.onclick = () => done(false);
  });
}
const showModal = sel => { $(sel).hidden = false; };
const hideModal = sel => { $(sel).hidden = true; };
const closeMore = () => { $('#moreSheet').hidden = true; };

/* ─────────────────────────── seed (shareable copy) ─────────────────────────── */
async function importSeedData(seed) {
  for (const p of seed.photos) {
    const blob = await (await fetch(p.dataUrl)).blob();
    await dbPutPhoto({ id: p.id, blob, name: p.name || (p.id + '.jpg'), type: p.type || 'image/jpeg', size: blob.size, ts: Date.now() });
    if (S.urls[p.id]) { try { URL.revokeObjectURL(S.urls[p.id]); } catch (e) {} }
    S.urls[p.id] = URL.createObjectURL(blob);
  }
  for (const m of (seed.meta || [])) await dbPutMeta(m.id, m);
}

async function handleSeed() {
  if (S.seedHandled) return;
  S.seedHandled = true;
  const seed = window.__SEED__;
  if (!seed || !seed.photos || !seed.photos.length) return;
  const inMemory = !S.idbOK;
  if (inMemory) {
    /* no storage available: keep everything in memory for this session */
    try {
      for (const p of seed.photos) {
        const blob = await (await fetch(p.dataUrl)).blob();
        const rec = { id: p.id, blob, name: p.name || (p.id + '.jpg'), type: p.type || 'image/jpeg', size: blob.size, ts: Date.now() };
        S.memPhotos[p.id] = rec;
        S.photos[p.id] = rec;
        S.urls[p.id] = URL.createObjectURL(blob);
      }
      (seed.meta || []).forEach(m => { S.meta[m.id] = m; S.memMeta[m.id] = m; });
      toast(seed.auto ? 'Your memories are ready 💛' : 'Opened a shared memory book 💌');
    } catch (e) { console.warn(e); }
    if (S.page >= 0) renderCurrent();
    return;
  }
  const hasMemories = Object.keys(S.photos).length > 0 ||
    Object.keys(S.meta).some(k => k !== '__seedAuto' && S.meta[k] && (S.meta[k].caption || S.meta[k].sentence || S.meta[k].text));
  if (seed.auto) {
    /* embedded gift photos: load silently once, never override the owner's own edits */
    if (S.meta['__seedAuto'] || hasMemories) return;
    try {
      await importSeedData(seed);
      await dbPutMeta('__seedAuto', { id: '__seedAuto', done: true });
      toast('Your memories are ready 💛');
      if (S.page >= 0) renderCurrent();
    } catch (e) {
      console.error(e);
      toast('Could not load embedded memories 😢', 'err');
    }
    return;
  }
  if (hasMemories) {
    const replace = await confirmDialog('This copy already has its own memories. Replace them with the shared ones? 💌');
    if (!replace) return;
  } else {
    const load = await confirmDialog('This file carries shared memories 💌 — load them here?');
    if (!load) return;
  }
  try {
    await importSeedData(seed);
    toast('Memories loaded ✓');
    if (S.page >= 0) renderCurrent(); else goTo(0, { instant: true, force: true });
  } catch (e) {
    console.error(e);
    toast('Could not load shared memories 😢', 'err');
  }
}

/* ─────────────────────────── wiring ─────────────────────────── */
function bindEvents() {
  /* opening */
  $('#openBtn').addEventListener('click', openApp);

  /* nav */
  $('#prevBtn').addEventListener('click', () => goTo(S.page - 1, { dir: -1 }));
  $('#nextBtn').addEventListener('click', () => goTo(S.page + 1, { dir: 1 }));
  $('#homeBtn').addEventListener('click', () => goTo(0));
  document.addEventListener('keydown', e => {
    if ($('#app').hidden || e.target.matches('input,textarea,[contenteditable]')) return;
    if (e.key === 'ArrowRight') goTo(S.page + 1, { dir: 1 });
    if (e.key === 'ArrowLeft') goTo(S.page - 1, { dir: -1 });
  });

  /* topbar */
  $('#musicBtn').addEventListener('click', () => { const p = $('#musicPop'); p.hidden = !p.hidden; });
  $('#moreBtn').addEventListener('click', () => { $('#moreSheet').hidden = false; });

  /* music */
  $('#musicPlay').addEventListener('click', () => Music.toggle());
  $('#musicMute').addEventListener('click', () => Music.setMuted(!Music.muted));
  $('#musicVol').addEventListener('input', e => Music.setVolume(+e.target.value / 100));

  /* share modal */
  $('#shareApps').addEventListener('click', shareViaApps);
  $('#shareBackup').addEventListener('click', shareBackup);
  $('#shareLink').addEventListener('click', copyLink);

  /* click delegation for pages & sheets */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const a = b.dataset.action;
    if (a === 'upload' || a === 'replacephoto') askUpload(b.dataset.slot);
    else if (a === 'editphoto') openEditor(b.dataset.slot);
    else if (a === 'deletephoto') deletePhotoFlow(b.dataset.slot);
    else if (a === 'editline') startEditLine(b.dataset.key);
    else if (a === 'resetline') {
      confirmDialog('Restore the original message? ✨').then(yes => {
        if (!yes) return;
        const key = b.dataset.key;
        dbPutMeta(key, { sentence: monthBySlot(key).line }).then(() => {
          delete S.meta[key].sentence;
          renderCurrent();
          toast('Original message restored ✓');
        });
      });
    }
    else if (a === 'startbook') goTo(1, { dir: 1 });
    else if (a === 'goto') goTo(+b.dataset.idx);
    else if (a === 'pdf') exportPDF();
    else if (a === 'png') exportPageImage('png');
    else if (a === 'jpg') exportPageImage('jpg');
    else if (a === 'share') openShare();
    else if (a === 'help') { closeMore(); showModal('#helpModal'); }
    else if (a === 'closemore') closeMore();
    else if (a === 'closeshare') hideModal('#shareModal');
    else if (a === 'closehelp') hideModal('#helpModal');
  });

  /* close overlays on backdrop tap */
  ['#musicPop', '#moreSheet', '#shareModal', '#helpModal'].forEach(sel => {
    $(sel).addEventListener('click', e => { if (e.target === $(sel)) $(sel).hidden = true; });
  });
  /* Escape closes any open overlay */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    ['#musicPop', '#moreSheet', '#shareModal', '#helpModal'].forEach(sel => { $(sel).hidden = true; });
  });

  /* captions */
  $('#pageHost').addEventListener('input', e => {
    if (e.target.matches('.caption')) {
      const slot = e.target.dataset.slot;
      clearTimeout(S._capT);
      S._capT = setTimeout(() => saveMeta(slot, { caption: e.target.value }), 350);
    }
  });

  wireEditableNames();
  wireEditor();

  /* refit photos on resize */
  window.addEventListener('resize', () => { if (S.page >= 0) refitPage($('#pageHost').firstElementChild); });
}

function openApp() {
  const cs = $('#coverScreen');
  cs.classList.add('gone');
  $('#app').hidden = false;
  $('#app').classList.add('reveal');
  if (S.fieldCover) S.fieldCover.stop();
  setTimeout(() => { cs.hidden = true; }, 950);
  /* if this is a shared copy, offer to load its memories now */
  if (window.__SEED__) setTimeout(() => handleSeed().catch(e => console.warn(e)), 500);
}

/* if the hosting platform injects a corner badge, lift the app above it */
function watchBadge() {
  const check = () => !!document.querySelector('#zcode-site-badge');
  if (check()) { document.body.classList.add('has-badge'); return; }
  const mo = new MutationObserver(() => { if (check()) { document.body.classList.add('has-badge'); mo.disconnect(); } });
  mo.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => mo.disconnect(), 10000);
}

function showStorageBanner() {
  if (S.idbOK) return;
  const b = $('#storageBanner');
  b.innerHTML = '⚠️ <b>photos can’t be saved permanently in this mode</b> — they will be lost when you close. Tap here for the easy fix →';
  b.hidden = false;
  b.addEventListener('click', () => showModal('#helpModal'));
  const st = $('#storageStatus');
  if (st) st.innerHTML = '<b>Storage status:</b> not available in this mode — use <b>⋯ → Share &amp; backup</b> to save your book as a file, or host it (see below).';
}

/* ─────────────────────────── boot ─────────────────────────── */
async function boot() {
  try {
    await initStore();
  } catch (e) { console.warn(e); }

  buildTimeline();
  bindEvents();

  /* help modal storage line */
  const stEl = $('#storageStatus');
  if (stEl && S.idbOK) stEl.innerHTML = '<b>Storage status:</b> working ✓ — photos &amp; messages save on this device automatically.';

  /* opening screen particles */
  if (!S.reduced) {
    S.fieldCover = new Particles($('#coverCanvas'), { hearts: 18, stars: 34 });
    S.fieldCover.start();
  } else {
    const f = new Particles($('#coverCanvas'), { hearts: 18, stars: 34 });
    f.drawOnce();
  }

  goTo(0, { instant: true, force: true });

  /* embedded gift photos: load them quietly at boot (auto seeds only) */
  if (window.__SEED__ && window.__SEED__.auto) {
    try { await handleSeed(); } catch (e) { console.warn(e); }
  }

  watchBadge();
  showStorageBanner();
}

document.addEventListener('DOMContentLoaded', boot);

/* small debug/test surface (used by automated tests; harmless) */
window.__LOVE__ = {
  S, goTo, renderPage, exportPDF, exportPageImage, buildShareHTML,
  async addPhotoFromDataURL(slot, dataURL) {
    const blob = await (await fetch(dataURL)).blob();
    await dbPutPhoto({ id: slot, blob, name: slot + '.jpg', type: blob.type || 'image/jpeg', size: blob.size, ts: Date.now() });
    if (S.urls[slot]) { try { URL.revokeObjectURL(S.urls[slot]); } catch (e) {} }
    S.urls[slot] = URL.createObjectURL(blob);
    renderCurrent();
  }
};
