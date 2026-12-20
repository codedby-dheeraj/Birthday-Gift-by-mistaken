
(() => {
'use strict';

// ================================================================
// ✏️ YOUR SCRAPBOOK WORDS — EDIT THE TEXT IN THIS SECTION ONLY
// Change the words between the quotation marks. Keep the commas.
// Use \\n in a value when you want a line break (e.g. "SPECIAL\\nDELIVERY").
// You can rewrite these messages however you like; the page design stays the same.
// ================================================================
const SCRAPBOOK_TEXT = {
  name: "Pazz",
  age: "20",
  greetingPrefix: "Dear",
  pagePreviousButton: "← Previous",
  pageNextButton: "Turn the page ♡ →",
  navPreviousButton: "‹ PREV",
  navNextButton: "NEXT ›",
  navFinishButton: "FINISH",
  swipeGuide: "SWIPE TO READ THE NEXT PAGE",
  previousAriaLabel: "Previous page",
  nextAriaLabel: "Next page",
  finishAriaLabel: "Finish letter",
  p1_topline: "Written somewhere in the stars, perhaps",
  p1_intro: "I hope all your little wishes find their way to you\n\n",
  p1_paragraph1: "feels like a good excuse to remind you that the world is full of beautiful things, and I hope you get to experience as many of them as possible.",
  p1_paragraph2: "And selfishly, I hope I get to be around for some of those moments too. \n",
  p1_paragraph3: "Growing up is all fun until you realise you're supposed to know what you're doing. So here's a suggestion: enjoy the cake, take too many pictures, laugh at the dumbest jokes",
  p1_note2: "your day, your little moment",
  p1_note1: "This much effort deserves at least a smile ♡.",
  p1_footer: "♡",
  p2_topline: "",
  p2_label: "a whole day just for you ♡",
  p2_kicker: "one of a kind · always",
  p2_stamp: "DATE\n21/Dec\n♡ {age} ♡",
  p2_paragraph1: "Don't know what things will look like in the future, but I'm happy that you're a part of my life right now. That's something I don't want to take for granted.",
  p2_paragraph2: "And I hope we get to look back at these little moments years from now and smile, remembering how young we were, the silly conversations, the unexpected laughs and all those tiny things that somehow became worth remembering.",
  p2_paragraph3: "",
  p2_paragraph4: "",
  p2_paragraph5: "",
  p2_note1: "I don't say it every day, but I'm         glad you're around.",
  p2_note2: "I hope you get everything you want, including extra dessert.",
  p2_note3: "You somehow make the simplest things memorable.",
  p2_note4: "I hope we never run out of random things to talk about.",
  p2_sideNote1: "today's favourite human",
  p2_sideNote2: "tucked away in time♡",
  p2_footer: "a few more lovely things ahead ♡",
  p3_topline: "you crossed my mind, again",
  p3_label: "until whenever",
  p3_heading: "birthday privileges activated",
  p3_paragraph1: "And if life ever feels overwhelming, remember that you don't have to figure everything out at once. Some things take time to bloom",
  p3_paragraph2: "",
  p3_quote: "\“Congratulations on surviving another 365 days of your own decisions\”",
  p3_paragraph3: "Not everything beautiful comes from searching for it. Sometimes the nicest things happen by accident, when you're simply going about your life without expecting anything. Maybe meeting you was one of those accidents.",
  p3_paragraph4: "",
  p3_paragraph5: "",
  p3_paragraph6: "Keep being you. The world is a little more interesting that way.",
  p3_signoff: "",
  p3_signature: "  Ephemeral♡",
  p3_stamp: "MADE\nWITH\nCARE",
  p3_note1: "someone give this girl more cake",
  p3_note2: "secretly rooting for you, always",
  p3_note3: "save some cake for tomorrow!",
  p3_note4: "a limited edition goofball.",
  p3_note5: "Another year closer to saying \"back in my day\".",
  p3_note6: "a walking reminder that patience is important",
  p3_date: "21 · DECember · 2026",
  p3_footer: "made with a little extra thought, just for you. ♡",
  ending_quote: "And just like that, a little moment became a memory worth keeping”",
  ending_note: "i did my best to create this ♡"
};

function applyScrapbookText() {
  const text = SCRAPBOOK_TEXT;
  document.querySelectorAll("[data-copy]").forEach(element => {
    const key = element.dataset.copy;
    if (Object.prototype.hasOwnProperty.call(text, key)) {
      element.textContent = String(text[key]).replaceAll("{age}", text.age);
      element.style.whiteSpace = "pre-line";
    }
  });
  const ageLabel = document.querySelector('[data-copy="ageLabel"]');
  if (ageLabel) {
    const ageNumber = Number(text.age);
    const ordinal = ageNumber % 100 >= 11 && ageNumber % 100 <= 13 ? "th" : ({1:"st",2:"nd",3:"rd"}[ageNumber % 10] || "th");
    ageLabel.textContent = `for your ${text.age}${ordinal} ♡`;
  }
  const greetingName = document.querySelector('[data-copy="greetingName"]');
  if (greetingName) greetingName.textContent = `${text.name},`;
  const greetingTitle = document.querySelector('.page-one .hand-title');
  if (greetingTitle) {
    const prefix = document.createElement('span');
    prefix.textContent = `${text.greetingPrefix} `;
    greetingTitle.replaceChildren(prefix, greetingName || document.createTextNode(`${text.name},`));
  }
  document.querySelectorAll('.scrap-page [data-prev]').forEach(button => button.textContent = text.pagePreviousButton);
  document.querySelectorAll('.scrap-page [data-next]').forEach(button => button.textContent = text.pageNextButton);
  const guide = document.getElementById('scrapbookGuide');
  if (guide) guide.textContent = text.swipeGuide;
  const navPrev = document.getElementById('scrapbookPrev');
  const navNext = document.getElementById('scrapbookNext');
  const navFinish = document.getElementById('scrapbookFinish');
  if (navPrev) { navPrev.textContent = text.navPreviousButton; navPrev.setAttribute('aria-label', text.previousAriaLabel); }
  if (navNext) { navNext.textContent = text.navNextButton; navNext.setAttribute('aria-label', text.nextAriaLabel); }
  if (navFinish) { navFinish.textContent = text.navFinishButton; navFinish.setAttribute('aria-label', text.finishAriaLabel); }
  const cutouts = document.querySelector(".pazz-cutouts");
  if (cutouts) {
    const letters = Array.from(text.name.toUpperCase()).slice(0, 8);
    cutouts.replaceChildren(...letters.map(letter => {
      const span = document.createElement("span");
      span.textContent = letter;
      return span;
    }));
    cutouts.setAttribute("aria-label", text.name.toUpperCase());
  }
}
applyScrapbookText();
// ================================================================
// END OF YOUR SCRAPBOOK WORDS — THE ANIMATION CODE BELOW IS NOT FOR EDITING
// ================================================================

// The Python original uses an 8-point bold monospace font. Tkinter's exact
// font metrics are platform-dependent; this browser port uses the closest
// available monospace face and retains the source's character-cell renderer.
const FONT_SIZE = 8 * 96 / 72;
const FONT_STACK = '"Cascadia Mono", Consolas, "Courier New", monospace';
const BASE_CANVAS_FONT = `bold ${FONT_SIZE}px ${FONT_STACK}`;
const INTRO_HEAD_FONT = `bold ${Math.max(8, FONT_SIZE * 1.16)}px "Press Start 2P", ${FONT_STACK}`;
const INTRO_BODY_FONT = `600 ${Math.max(10, FONT_SIZE * 1.30)}px "Pixelify Sans", ${FONT_STACK}`;
const FPS = 30;
const D2R = Math.PI / 180;
const T_ENV_IN = 1.6;
const T_CUR0 = 1.9;
const T_CUR1 = 4.1;
const T_CLICK = 4.55;
const T_BURN = T_CLICK + 0.12;
const T_SPREAD = 3.4;
const T_R0 = T_BURN + 2.3;
const T_FORM = 3.8;
const T_GLOW = T_R0 + 1.8;
const T_FIRE_END = T_BURN + T_SPREAD + 2.2;
const LV = 40;
const BG = [0.010, 0.007, 0.012];

const clamp = (v, lo = 0, hi = 1) => v < lo ? lo : (v > hi ? hi : v);
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const sc = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const hypot = Math.hypot;
const pyMod = (a, b) => ((a % b) + b) % b;
const keyOf = (r, c) => r * COLS + c;

// A small MT19937 implementation with Python's integer-seed, random(),
// getrandbits(), randrange() and shuffle() semantics. This keeps the
// repository's seeded procedural layout and particle sequence deterministic.
class PythonRandom {
  constructor(seed) {
    this.mt = new Uint32Array(624);
    this.mti = 624;
    this.initByArray([seed >>> 0]);
  }
  initGenrand(seed) {
    this.mt[0] = seed >>> 0;
    for (let i = 1; i < 624; i++) {
      const x = this.mt[i - 1] ^ (this.mt[i - 1] >>> 30);
      this.mt[i] = (Math.imul(1812433253, x) + i) >>> 0;
    }
    this.mti = 624;
  }
  initByArray(key) {
    this.initGenrand(19650218);
    let i = 1, j = 0;
    for (let k = Math.max(624, key.length); k > 0; k--) {
      const x = this.mt[i - 1] ^ (this.mt[i - 1] >>> 30);
      this.mt[i] = ((this.mt[i] ^ Math.imul(x, 1664525)) + key[j] + j) >>> 0;
      i++; j++;
      if (i >= 624) { this.mt[0] = this.mt[623]; i = 1; }
      if (j >= key.length) j = 0;
    }
    for (let k = 623; k > 0; k--) {
      const x = this.mt[i - 1] ^ (this.mt[i - 1] >>> 30);
      this.mt[i] = ((this.mt[i] ^ Math.imul(x, 1566083941)) - i) >>> 0;
      i++;
      if (i >= 624) { this.mt[0] = this.mt[623]; i = 1; }
    }
    this.mt[0] = 0x80000000;
    this.mti = 624;
  }
  uint32() {
    const mag01 = [0, 0x9908b0df];
    if (this.mti >= 624) {
      let kk;
      for (kk = 0; kk < 227; kk++) {
        const y = (this.mt[kk] & 0x80000000) | (this.mt[kk + 1] & 0x7fffffff);
        this.mt[kk] = (this.mt[kk + 397] ^ (y >>> 1) ^ mag01[y & 1]) >>> 0;
      }
      for (; kk < 623; kk++) {
        const y = (this.mt[kk] & 0x80000000) | (this.mt[kk + 1] & 0x7fffffff);
        this.mt[kk] = (this.mt[kk - 227] ^ (y >>> 1) ^ mag01[y & 1]) >>> 0;
      }
      const y = (this.mt[623] & 0x80000000) | (this.mt[0] & 0x7fffffff);
      this.mt[623] = (this.mt[396] ^ (y >>> 1) ^ mag01[y & 1]) >>> 0;
      this.mti = 0;
    }
    let y = this.mt[this.mti++];
    y ^= y >>> 11;
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    y ^= y >>> 18;
    return y >>> 0;
  }
  random() {
    const a = this.uint32() >>> 5;
    const b = this.uint32() >>> 6;
    return (a * 67108864 + b) / 9007199254740992;
  }
  getrandbits(k) {
    if (k <= 0) return 0;
    if (k <= 32) return this.uint32() >>> (32 - k);
    throw new Error('getrandbits width > 32 is not used by this animation');
  }
  randbelow(n) {
    const bits = Math.floor(Math.log2(n)) + 1;
    let r;
    do { r = this.getrandbits(bits); } while (r >= n);
    return r;
  }
  randrange(n) { return this.randbelow(n); }
  uniform(a, b) { return a + (b - a) * this.random(); }
  shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = this.randbelow(i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
  }
}
const rng = new PythonRandom(21);

const canvas = document.getElementById('art');
const ctx = canvas.getContext('2d', { alpha: true });
// A separate viewport-sized canvas carries only the animated galaxy. Keeping it
// behind the original art canvas lets the existing animation stay transparent
// and preserves every original character-cell, button and transition.
const galaxyCanvas = document.createElement('canvas');
galaxyCanvas.id = 'pixel-galaxy-background';
galaxyCanvas.setAttribute('aria-hidden', 'true');
Object.assign(galaxyCanvas.style, {
  position: 'fixed', inset: '0', width: '100vw', height: '100vh',
  display: 'block', zIndex: '0', pointerEvents: 'none'
});
document.body.insertBefore(galaxyCanvas, document.body.firstChild);
const galaxyCtx = galaxyCanvas.getContext('2d', { alpha: false });
const stageForGalaxy = document.getElementById('stage');
if (stageForGalaxy) {
  stageForGalaxy.style.zIndex = '1';
  // The supplied stylesheet marks the stage background !important. Override
  // that rule so the full-screen galaxy behind it is actually visible.
  stageForGalaxy.style.setProperty('background', 'transparent', 'important');
}
canvas.style.position = 'relative';
canvas.style.zIndex = '1';
// The global canvas rule also uses !important; a normal inline assignment is
// not enough to make the foreground art canvas transparent.
canvas.style.setProperty('background', 'transparent', 'important');
const giftGateForGalaxy = document.getElementById('giftGate');
if (giftGateForGalaxy) {
  // Keep the gift illustration and its opening animation, but let the stars
  // show through the full-screen gate instead of covering them with black.
  giftGateForGalaxy.style.setProperty('background', 'transparent', 'important');
}
ctx.font = BASE_CANVAS_FONT;
ctx.imageSmoothingEnabled = false;
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
const CW = ctx.measureText('M').width;
// Tk's Courier-family line-space is close to 1.2 times its 8-point size.
const CH = Math.ceil(FONT_SIZE * 1.2);
const screenH = Math.max(1, window.innerHeight || window.screen.height || 768);
const ROWS = Math.floor(Math.max(30, Math.min(46, (screenH - 140) / CH)));
const COLS = Math.floor(ROWS * CH / CW);
const W = COLS * CW;
const H = ROWS * CH;
const S = H / 640;
const DPR = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
canvas.width = Math.round(W * DPR);
canvas.height = Math.round(H * DPR);
canvas.style.width = `${W}px`;
// Let CSS max-width/max-height scale the intrinsic canvas proportionally.
canvas.style.height = 'auto';
ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
ctx.font = BASE_CANVAS_FONT;
ctx.imageSmoothingEnabled = false;
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';

const hxCache = new Map();
function hexc(c) {
  const k0 = Math.trunc(clamp(c[0]) * (LV - 0.01));
  const k1 = Math.trunc(clamp(c[1]) * (LV - 0.01));
  const k2 = Math.trunc(clamp(c[2]) * (LV - 0.01));
  const key = `${k0},${k1},${k2}`;
  let s = hxCache.get(key);
  if (s === undefined) {
    const vals = [k0, k1, k2].map(v => Math.trunc(v * 255 / (LV - 1)));
    s = '#' + vals.map(v => v.toString(16).padStart(2, '0')).join('');
    hxCache.set(key, s);
  }
  return s;
}
const BG_HEX = hexc(BG);

const P = Array.from({ length: 256 }, (_, i) => i);
rng.shuffle(P);
const N = Array.from({ length: 256 }, () => rng.uniform(-1, 1));
function vn(x, y) {
  let xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  xi &= 255; yi &= 255;
  const x1 = (xi + 1) & 255, y1 = (yi + 1) & 255;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = N[P[(P[xi] + yi) & 255]];
  const b = N[P[(P[x1] + yi) & 255]];
  const c = N[P[(P[xi] + y1) & 255]];
  const d = N[P[(P[x1] + y1) & 255]];
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function nz(t, a = 1) {
  return (Math.sin(t * 2.1 * a) + 0.7 * Math.sin(t * 3.3 * a + 1.7) + 0.4 * Math.sin(t * 5.7 * a + 0.6)) / 2.1;
}
const HS = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => rng.random()));
const HS2 = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => rng.random()));
function rampLut(stops, n = 64) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const v = i / (n - 1);
    for (let k = 0; k < stops.length - 1; k++) {
      const [a, ca] = stops[k], [b, cb] = stops[k + 1];
      if (v <= b) { out.push(mix(ca, cb, (v - a) / (b - a))); break; }
    }
  }
  return out;
}
const FIRE = [
  [0.00, [0.30, 0.01, 0.00]], [0.18, [0.78, 0.05, 0.01]],
  [0.38, [1.00, 0.24, 0.02]], [0.60, [1.00, 0.52, 0.05]],
  [0.80, [1.00, 0.80, 0.26]], [1.00, [1.00, 0.98, 0.82]]
];
const LUT = rampLut(FIRE);
const REDS = [
  [0.00, [0.10, 0.00, 0.02]], [0.22, [0.34, 0.01, 0.05]],
  [0.45, [0.66, 0.04, 0.09]], [0.68, [0.90, 0.09, 0.15]],
  [0.88, [1.00, 0.24, 0.26]], [1.00, [1.00, 0.55, 0.52]]
];
const RLUT = rampLut(REDS);
const RCH = '-=+*#%&@8';
const SMOKE_C = [0.50, 0.44, 0.44];
const BLUES = [
  [0.00, [0.01, 0.03, 0.16]], [0.25, [0.03, 0.14, 0.52]],
  [0.50, [0.10, 0.38, 0.95]], [0.75, [0.50, 0.78, 1.00]],
  [1.00, [1.00, 1.00, 1.00]]
];
const BLUE = rampLut(BLUES);
const CX = W / 2;
const EW = 0.76 * W;
const EH = 0.74 * EW;
const ECY = 0.55 * H;
const EX0 = CX - EW / 2, EX1 = CX + EW / 2;
const EY0 = ECY - EH / 2, EY1 = ECY + EH / 2;
const FLAP_H = 0.50 * EH;
const TIPY = EY0 + FLAP_H;
const HR = 0.062 * H;
const HCY = TIPY - 0.25 * HR;
const XPL = CX - 0.17 * EW, XPR = CX + 0.17 * EW;
const YPL = EY0 + FLAP_H * (1 - 0.17 * EW / (EW / 2));
const IGX = CX, IGY = HCY;
const GLYPH = {
  F: ['###', '#..', '##.', '#..', '#..'],
  O: ['###', '#.#', '#.#', '#.#', '###'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'],
  Y: ['#.#', '#.#', '.#.', '.#.', '.#.'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'],
  ' ': ['...', '...', '...', '...', '...']
};
const TEXT = 'FOR YOU';
const TXT = ['', '', '', '', ''];
for (let i = 0; i < TEXT.length; i++) {
  for (let k = 0; k < 5; k++) TXT[k] += GLYPH[TEXT[i]][k] + (i < TEXT.length - 1 ? '.' : '');
}
const TW = TXT[0].length;
const TC0 = Math.trunc(CX / CW - TW);
const TR0 = Math.trunc((HCY + 1.2 * HR) / CH) + 2;
function ink(r, c) {
  const px = Math.floor((c - TC0) / 2), py = r - TR0;
  return c >= TC0 && px >= 0 && px < TW && py >= 0 && py < 5 && TXT[py][px] === '#';
}
const PAPER = '#%&@8';
const FLAPC = [0.85, 0.67, 0.44];
const BODYC = [0.73, 0.55, 0.34];
const SIDEC = [0.66, 0.48, 0.29];
const BOTC = [0.78, 0.60, 0.38];
const INK = [0.14, 0.08, 0.05];
const INKT = [0.24, 0.12, 0.06];
const STRIPE = [[0.74, 0.17, 0.15], [0.93, 0.88, 0.76], [0.17, 0.29, 0.64]];

function heartF(hx, hy, s) {
  const X = hx / s;
  const Y = (hy - 0.25) / s + 0.25;
  return (X * X + Y * Y - 1) ** 3 - X * X * Y ** 3;
}
function inSeal(x, y) {
  const hx = (x - CX) / HR, hy = (HCY - y) / HR;
  return -1.4 < hx && hx < 1.4 && -1.3 < hy && hy < 1.6 && heartF(hx, hy, 1) <= 0;
}
function envStyle(r, c, x, y, hs, hs2) {
  if (x < EX0 || x > EX1 || y < EY0 || y > EY1) return null;
  const hx = (x - CX) / HR, hy = (HCY - y) / HR;
  if (-1.4 < hx && hx < 1.4 && -1.3 < hy && hy < 1.6 && heartF(hx, hy, 1) <= 0) {
    const k = clamp(0.5 - 0.30 * hx + 0.28 * hy);
    if (heartF(hx, hy, 0.90) > 0) return ['#', [0.50, 0.13, 0.28]];
    if (heartF(hx, hy, 0.70) > 0) return ['&%#'[Math.trunc(hs * 3) % 3], mix([0.86, 0.40, 0.58], [1.0, 0.74, 0.86], k)];
    if ((hx + 0.40) ** 2 + (hy - 0.60) ** 2 < 0.045) return ['*', [1.0, 0.93, 0.97]];
    return ['@%'[hs2 > 0.82 ? 1 : 0], mix([0.74, 0.24, 0.44], [0.97, 0.60, 0.76], k)];
  }
  if (ink(r, c)) return ['@', INKT];
  if (ink(r - 1, c - 1)) return ['%', [0.45, 0.29, 0.15]];
  const fh = FLAP_H * (1 - Math.abs(x - CX) / (EW / 2));
  const dfl = EY0 + fh - y;
  if (Math.abs(dfl) < 0.45 * CH) return [x < CX ? '\\' : '/', INK];
  let side = false;
  if (dfl < 0) {
    if (x <= XPL) {
      const yl = EY1 + (YPL - EY1) * (x - EX0) / (XPL - EX0);
      if (Math.abs(y - yl) < 0.45 * CH) return ['/', INK];
      side = y < yl;
    } else if (x >= XPR) {
      const yr = YPL + (EY1 - YPL) * (x - XPR) / (EX1 - XPR);
      if (Math.abs(y - yr) < 0.45 * CH) return ['\\', INK];
      side = y < yr;
    }
  }
  if (x < EX0 + 1.3 * CW || x > EX1 - 1.3 * CW || y < EY0 + 0.9 * CH || y > EY1 - 0.9 * CH) {
    return ['/', STRIPE[Math.floor((c + r) % 6 / 2)]];
  }
  const base = dfl >= 0 ? FLAPC : (side ? SIDEC : BOTC);
  let k = (1.06 - 0.20 * (y - EY0) / EH) * (0.88 + 0.24 * hs2);
  if (dfl < 0 && dfl > -1.4 * CH) k *= 0.72 + 0.20 * (-dfl) / (1.4 * CH);
  else if (0.45 * CH < dfl && dfl < 1.4 * CH) k *= 1.07;
  return [PAPER[Math.trunc(hs * PAPER.length) % PAPER.length], [base[0] * k, base[1] * k, base[2] * k]];
}

const raw = [], SHD = [];
for (let r = 0; r < ROWS; r++) {
  const y = (r + 0.5) * CH;
  for (let c = 0; c < COLS; c++) {
    const x = (c + 0.5) * CW;
    const st = envStyle(r, c, x, y, HS[r][c], HS2[r][c]);
    if (st !== null) raw.push([r, c, st[0], st[1], x, y]);
    else if (EX0 + 0.9 * CW <= x && x <= EX1 + 1.8 * CW && EY0 + 0.8 * CH <= y && y <= EY1 + 2.0 * CH) SHD.push([r, c, x, y]);
  }
}
let MAXD = 0;
for (const e of raw) MAXD = Math.max(MAXD, hypot(e[4] - IGX, e[5] - IGY));
const ENVC = [], SEALC = [];
for (const [r, c, ch, col, x, y] of raw) {
  const d = hypot(x - IGX, y - IGY);
  const nzv = vn(x * 0.035 + 4, y * 0.035 + 9) * 0.5 + 0.5;
  const tb = T_SPREAD * (d / MAXD) ** 0.92 + 0.6 * nzv * Math.min(1, d / (0.12 * H));
  ENVC.push([r, c, ch, col, tb, HS[r][c], HS2[r][c], x, y]);
  if (inSeal(x, y)) SEALC.push([r, c]);
}
const ENV_SORTED = ENVC.slice().sort((a, b) => a[4] - b[4]);
const TBS = ENV_SORTED.map(e => e[4]);
const SHDC = [];
for (const [r, c, x, y] of SHD) {
  const d = hypot(x - IGX, y - IGY);
  const tb = T_SPREAD * (d / MAXD) ** 0.92;
  const ex = Math.max(0, x - EX1, EX0 - x), ey = Math.max(0, y - EY1, EY0 - y);
  const f = 1 - clamp(hypot(ex, ey) / (2 * CW));
  SHDC.push([r, c, f > 0.45 ? ':' : '.', sc([0.12, 0.08, 0.06], 0.35 + 0.65 * f), tb, HS[r][c]]);
}
const BED = [];
const RB0 = Math.trunc(EY1 / CH) + 1;
for (const rr of [RB0, RB0 + 1]) {
  if (rr >= ROWS) continue;
  for (let c = 0; c < COLS; c++) {
    const x = (c + 0.5) * CW;
    const u = 1 - ((x - CX) / (EW * 0.50)) ** 2;
    if (u > 0.12) BED.push([rr, c, Math.sqrt(u), HS[rr][c], rr === RB0]);
  }
}

const RX = 0.815 * W;
const RR = 0.088 * H;
const RY = 0.405 * H;
const STEM_Y1 = 0.815 * H;
const HEAD_B = RY + 1.38 * RR;
const TOP_Y = RY - 1.1 * RR;
const STEM_HW = 0.80 * CW;
const LAYERS = [[1.00, 5, 0.00, 0.17], [0.82, 5, 0.90, 0.16], [0.65, 4, 1.70, 0.15], [0.49, 3, 2.40, 0.13]];
const LBASE = [0.34, 0.40, 0.46, 0.52];
const SPIR_R = 0.30;
const SEPALS = [
  [-0.55, 1.00, 212, 1.00, 0.13, -0.10], [-0.22, 1.10, 245, 0.90, 0.11, -0.08],
  [0.55, 1.00, -32, 1.00, 0.13, 0.10], [0.22, 1.10, -65, 0.90, 0.11, 0.08],
  [0.00, 1.15, 270, 0.72, 0.10, 0.00]
];
const LEAVES = [[2.10, 150, 1.55, 0.36, 0.16], [2.70, 28, 1.45, 0.33, -0.14], [3.10, 155, 1.10, 0.26, 0.12]];
const THORNS = [[0.585 * H, 1], [0.665 * H, -1], [0.745 * H, 1]];
const GREEN_D = [0.03, 0.14, 0.05];
const GREEN_L = [0.14, 0.45, 0.18];
function stemX(y) { return RX + 0.016 * H * Math.sin((y - RY) / (0.17 * H)); }
function leafHit(x, y, ax, ay, ang, L, Wd, bend) {
  const ca = Math.cos(ang * D2R), sa = Math.sin(ang * D2R);
  const dx = x - ax, dy = y - ay;
  const s = (dx * ca - dy * sa) / L;
  if (s < 0 || s > 1) return null;
  const v = dx * sa + dy * ca - bend * L * s * s;
  const w = Wd * Math.sin(Math.PI * s ** 0.7) * (1 + 0.07 * Math.sin(s * 38));
  if (w <= 0.3 || Math.abs(v) > w) return null;
  return [s, v / w];
}
function layerB(k, th) {
  const [R, n, ph, amp] = LAYERS[k];
  const s = pyMod((th + ph) * n / (2 * Math.PI), 1.0);
  return [R * (1 - amp * (1 - s ** 0.55)), s];
}
function roseSample(x, y) {
  const dx = x - RX, dy = y - RY;
  for (const [ax, ay, ang, L, Wd, bend] of SEPALS) {
    const h = leafHit(x, y, RX + ax * RR, RY + ay * RR, ang, L * RR, Wd * RR, bend);
    if (h) return ['sepal', h[0], h[1]];
  }
  const ex = dx / RR, ey = dy / (RR * 0.84);
  const uu = hypot(ex, ey);
  if (uu <= 1.18) {
    const th = Math.atan2(ey, ex);
    const Rth = 1 + 0.045 * Math.cos(5 * th + 0.7) + 0.03 * Math.cos(8 * th + 2.1);
    const u = uu / Rth;
    if (u <= 1) {
      if (u < SPIR_R) return ['spiral', u / SPIR_R, th];
      for (let k = LAYERS.length - 1; k >= 0; k--) {
        const [b] = layerB(k, th);
        if (u <= b) return ['petal', k, u, th];
      }
    }
  }
  const cx2 = dx / (RR * 0.78), cy2 = (dy - RR * 0.70) / (RR * 0.74);
  if (cx2 * cx2 + cy2 * cy2 <= 1) return ['cup', cx2, cy2];
  const rx = dx / (RR * 0.20), ry = (dy - RR * 1.42) / (RR * 0.18);
  if (rx * rx + ry * ry <= 1) return ['recept', rx, ry];
  if (HEAD_B - 0.1 * RR <= y && y <= STEM_Y1) {
    const sxv = stemX(y);
    if (Math.abs(x - sxv) <= STEM_HW) return ['stem', (x - sxv) / STEM_HW, y];
    for (const [ty, sg] of THORNS) {
      const f = (y - ty) / (0.028 * H);
      if (0 <= f && f <= 1) {
        const e = (x - sxv) * sg - STEM_HW;
        if (0 <= e && e <= 2.6 * CW * f) return ['thorn', sg];
      }
    }
    for (const [ay, ang, L, Wd, bend] of LEAVES) {
      const ayy = RY + ay * RR;
      const h = leafHit(x, y, stemX(ayy), ayy, ang, L * RR, Wd * RR, bend);
      if (h) return ['leaf', h[0], h[1]];
    }
  }
  return null;
}
function rch(I) { return RCH[Math.trunc(clamp(0.20 + 0.80 * I) * (RCH.length - 0.01))]; }
function contrast(I) { return clamp(0.52 + (I - 0.45) * 1.45); }
function roseStyle(smp, hs, hs2) {
  const kind = smp[0];
  if (kind === 'spiral') {
    const u = smp[1], th = smp[2];
    const p = u * 2.6 + th / (2 * Math.PI), f = p - Math.floor(p);
    let I = 0.26 + 0.62 * f ** 1.3;
    if (f < 0.16) I *= 0.25 + f * 4.7;
    I *= 0.60 + 0.40 * u;
    I *= 0.74 + 0.52 * (0.5 + 0.5 * Math.cos(th + 2.36));
    I = contrast(clamp(I * (0.94 + 0.12 * hs)));
    return [rch(I), RLUT[Math.trunc(I * 63)]];
  }
  if (kind === 'petal') {
    const k = smp[1], u = smp[2], th = smp[3];
    const [b, s] = layerB(k, th);
    const w = u / b;
    let I = LBASE[k] + 0.30 * w ** 2;
    if (w > 0.88) I += 0.34 * (w - 0.88) / 0.12;
    let bn;
    if (k + 1 < LAYERS.length) [bn] = layerB(k + 1, th); else bn = SPIR_R;
    const g = u - bn;
    if (g < 0.10) I *= 0.25 + 7.5 * Math.max(0, g);
    if (s < 0.16) I *= 0.40 + 3.75 * s;
    else if (s > 0.92) I += 0.12;
    const lit = 0.5 + 0.5 * Math.cos(th + 2.36);
    I *= 0.72 + 0.56 * lit;
    I = contrast(clamp(I * (0.94 + 0.12 * hs)));
    if (hs2 > 0.985 && w > 0.5) return ['*', [1.0, 0.72, 0.66]];
    return [rch(I), RLUT[Math.trunc(I * 63)]];
  }
  if (kind === 'cup') {
    const cx2 = smp[1], cy2 = smp[2];
    const seam = Math.abs(Math.sin((cx2 * 1.6 + cy2 * 0.4) * Math.PI * 1.5));
    let I = 0.36 + 0.20 * (-cx2) + 0.08 * (-cy2);
    I *= 0.55 + 0.45 * seam ** 0.6;
    I *= 1 - 0.35 * (cx2 * cx2 + cy2 * cy2) * 0.8;
    I = contrast(clamp(I * (0.9 + 0.2 * hs)));
    return [rch(I), RLUT[Math.trunc(I * 63)]];
  }
  if (kind === 'recept') return ['@', mix([0.06, 0.20, 0.08], [0.14, 0.42, 0.17], clamp(0.5 - 0.5 * smp[1]))];
  if (kind === 'stem') {
    const v = smp[1], col = mix(GREEN_D, GREEN_L, clamp(0.5 - 0.5 * v));
    return [hs < 0.85 ? '|' : ':', col];
  }
  if (kind === 'thorn') return [smp[1] > 0 ? '>' : '<', [0.62, 0.12, 0.08]];
  const s = smp[1], v = smp[2];
  if (Math.abs(v) < 0.10) return [':', [0.22, 0.62, 0.28]];
  const vein = pyMod(s * 7.0 - Math.abs(v) * 1.5, 1.0);
  if (vein < 0.10 && kind === 'leaf') return [':', [0.17, 0.52, 0.22]];
  let t = clamp(1 - Math.abs(v)) ** 1.2 * 0.8 + 0.2 * hs;
  t *= 0.8 + 0.4 * (0.5 + 0.5 * v);
  return ['#%&'[Math.trunc(hs * 3) % 3], mix(GREEN_D, GREEN_L, clamp(t))];
}

const RAWR = [];
for (let r = 0; r < ROWS; r++) {
  const y = (r + 0.5) * CH;
  for (let c = 0; c < COLS; c++) {
    const x = (c + 0.5) * CW;
    const smp = roseSample(x, y);
    if (smp !== null) RAWR.push([r, c, smp, HS[r][c], HS2[r][c], x, y]);
  }
}
const ROSEMASK = new Set(RAWR.map(e => keyOf(e[0], e[1])));
const EDGE = new Set(), HALO = new Set();
for (const e of RAWR) {
  const r = e[0], c = e[1];
  for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
    if (!ROSEMASK.has(keyOf(r + dr, c + dc))) EDGE.add(keyOf(r, c));
  }
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    const k = keyOf(r + dr, c + dc);
    if (!ROSEMASK.has(k)) HALO.add(k);
  }
}
const ROSEC = [];
for (const [r, c, smp, hs, hs2, x, y] of RAWR) {
  const [ch, col] = roseStyle(smp, hs, hs2);
  const k = clamp((y - TOP_Y) / (STEM_Y1 - TOP_Y));
  const tk = T_R0 + 0.1 + k * T_FORM + rng.random() * 0.40;
  ROSEC.push([tk, r, c, ch, col, x, y, EDGE.has(keyOf(r, c)), hs]);
}
function bisectRight(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) { const mid = (lo + hi) >>> 1; if (x < a[mid]) hi = mid; else lo = mid + 1; }
  return lo;
}
const RP = [];
for (const [tk, r, c, ch, col, x, y] of ROSEC) {
  const lim = tk - T_BURN - 0.85;
  const n = bisectRight(TBS, lim);
  const src = ENV_SORTED[rng.randrange(Math.max(1, n))];
  const sx = src[7], sy = src[8];
  let ts = Math.max(T_BURN + src[4] + 0.1, tk - 2.2);
  ts = Math.min(ts, tk - 0.75);
  const dx = x - sx, dy = y - sy, dd = hypot(dx, dy) + 1e-6;
  RP.push([ts, tk, sx, sy, x, y, -dy / dd, dx / dd,
    rng.uniform(-0.12, 0.12) * dd, rng.uniform(0.05, 0.13) * H, rng.uniform(0, 6.28)]);
}
function fpos(f, s) {
  const [ts, tk, sx, sy, tx, ty, nx, ny, amp, lift, ph] = f;
  const e = s * s * (3 - 2 * s), sn = Math.sin(Math.PI * s);
  const x = sx + (tx - sx) * e + nx * amp * sn + 3.0 * S * Math.sin(s * 13 + ph) * (1 - s);
  const y = sy + (ty - sy) * e + ny * amp * sn - lift * sn;
  return [x, y];
}

const LX = RX, LY = RY;
const NB = 720;
const BGE = [];
for (let r = 0; r < ROWS; r++) {
  const y = (r + 0.5) * CH;
  for (let c = 0; c < COLS; c++) {
    if (ROSEMASK.has(keyOf(r, c))) continue;
    const x = (c + 0.5) * CW;
    const dx = x - LX, dy = y - LY;
    const angle = Math.atan2(dy, dx);
    const dn = hypot(dx, dy) / (0.55 * H);
    const ab = Math.trunc(((angle + Math.PI) / (2 * Math.PI)) * NB) % NB;
    BGE.push([r, c, ab, dn, HALO.has(keyOf(r, c))]);
  }
}
const NCH = 3;
const BGCH = [BGE.filter((_, i) => i % NCH === 0), BGE.filter((_, i) => i % NCH === 1), BGE.filter((_, i) => i % NCH === 2)];
const BGC = new Map();
const RAYF = new Float64Array(NB), RAYM = new Float64Array(NB);
const LIGHTC = [0.92, 0.48, 0.66], WHITE = [1.00, 0.88, 0.84];
const BGRAMP = '.:-=+*#';
function bgTables(tt) {
  for (let i = 0; i < NB; i++) {
    const a = -Math.PI + (i + 0.5) * (2 * Math.PI / NB);
    const r1 = (0.5 + 0.5 * Math.sin(a * 23 + 1.6 * Math.sin(a * 3 + tt * 0.15) + tt * 0.10)) ** 6;
    const r2 = (0.5 + 0.5 * Math.sin(a * 47 - tt * 0.12 + 1.5 * Math.sin(a * 5 - tt * 0.10))) ** 9;
    const r3 = (0.5 + 0.5 * Math.sin(a * 11 + tt * 0.08)) ** 4;
    RAYF[i] = 0.55 * r1 + 0.50 * r2 + 0.20 * r3;
    let mn = 0;
    for (let k = 0; k < 8; k++) {
      const d = Math.abs(pyMod(a - k * Math.PI / 4 + Math.PI, 2 * Math.PI) - Math.PI);
      if (d < 0.3) mn += (k % 2 === 0 ? 1.0 : 0.65) * Math.exp(-((d / 0.045) ** 2)) * (0.88 + 0.12 * Math.sin(tt * 0.9 + k * 1.3));
    }
    RAYM[i] = mn;
  }
}
function bgEval(e, tt, gt) {
  const [r, c, ab, dn, halo] = e;
  const core = Math.exp(-dn * 2.8), glow = Math.exp(-dn * 1.3);
  let I = (0.95 * core + 0.16 * glow + 0.62 * RAYF[ab] * Math.exp(-dn * 1.9) + 0.85 * RAYM[ab] * Math.exp(-dn * 1.05)) * gt;
  if (halo) I *= 0.22;
  if (I < 0.05) return null;
  I = Math.min(I, 1.3);
  const ch = BGRAMP[Math.min(BGRAMP.length - 1, Math.trunc(I * BGRAMP.length * 0.8))];
  return [ch, BLUE[Math.trunc(clamp(I) * 63)]];
}
const ARW = [[0.0,0.0],[0.0,0.86],[0.19,0.69],[0.31,0.99],[0.44,0.93],[0.32,0.65],[0.58,0.65]];
const PH = 0.21 * H;
const POLY = ARW.map(([x, y]) => [x * PH, y * PH]);
function pip(px, py) {
  let ins = false, j = POLY.length - 1;
  for (let i = 0; i < POLY.length; i++) {
    const [xi, yi] = POLY[i], [xj, yj] = POLY[j];
    if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi) ins = !ins;
    j = i;
  }
  return ins;
}
function pdist(px, py) {
  let best = 1e9;
  for (let i = 0; i < POLY.length; i++) {
    const [ax, ay] = POLY[i], [bx, by] = POLY[(i + 1) % POLY.length];
    const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy + 1e-9;
    const t = clamp(((px - ax) * vx + (py - ay) * vy) / L2);
    const d = hypot(px - (ax + vx * t), py - (ay + vy * t));
    if (d < best) best = d;
  }
  return best;
}
const CUR_FILL = [], CUR_EDGE = [], CUR_GLOW = [], CUR_SHAD = [];
const occ = new Set();
const NC = Math.trunc(0.58 * PH / CW) + 3, NR = Math.trunc(PH / CH) + 3;
for (let j = 0; j < NR; j++) {
  for (let i = 0; i < NC; i++) {
    let cin = 0, core = 0;
    for (const sy of [1/6, 3/6, 5/6]) for (const sx of [1/6, 3/6, 5/6]) {
      const px = (i + sx) * CW, py = (j + sy) * CH;
      if (pip(px, py)) { cin++; if (pdist(px, py) > 0.9 * CW) core++; }
    }
    const cxm = (i + 0.5) * CW, cym = (j + 0.5) * CH;
    const hh = ((j * 7 + i * 13) % 10) / 10.0;
    if (core >= 5) {
      const t = clamp((cym / PH) * 0.85 + (cxm / (0.58 * PH)) * 0.15);
      let col = mix([0.52, 0.22, 0.97], [1.0, 0.42, 0.74], t);
      const bev = pdist(cxm, cym) < 1.8 * CW;
      if (bev) col = mix(col, [1.0, 0.92, 1.0], 0.20);
      CUR_FILL.push([j, i, bev ? '%' : '@', col, hh]);
      occ.add(`${j},${i}`);
    } else if (cin >= 3) {
      CUR_EDGE.push([j, i, hh]);
      occ.add(`${j},${i}`);
    } else {
      const d = pdist(cxm, cym);
      if (d < 1.9 * CW) CUR_GLOW.push([j, i, 1 - d / (1.9 * CW), hh]);
    }
  }
}
for (const k of occ) {
  const [j, i] = k.split(',').map(Number);
  if (!occ.has(`${j + 1},${i + 1}`)) CUR_SHAD.push([j + 1, i + 1]);
}
const TGX = CX - 0.004 * W, TGY = HCY - 0.015 * H;
function cursorPos(t) {
  const s = clamp((t - T_CUR0) / (T_CUR1 - T_CUR0));
  const k = 1 - (1 - s) ** 3.5;
  const p0 = [1.10 * W, 0.04 * H], p1 = [0.95 * W, 0.80 * H], p2 = [0.64 * W, 0.78 * H], p3 = [TGX, TGY];
  const u = 1 - k;
  const x = u ** 3 * p0[0] + 3 * u * u * k * p1[0] + 3 * u * k * k * p2[0] + k ** 3 * p3[0];
  const y = u ** 3 * p0[1] + 3 * u * u * k * p1[1] + 3 * u * k * k * p2[1] + k ** 3 * p3[1];
  return [x, y];
}

let items = new Map();
let sparks = [], smoke = [], bits = [];
const st = { burst: false, click: false, hot: false };
const HEAT = Array.from({ length: ROWS + 2 }, () => new Float64Array(COLS));
const FSET = {1:".'", 2:':.', 3:"^'", 4:'^*', 5:'*(', 6:'(+)', 7:'%&', 8:'#%', 9:'#@', 10:'@'};
let frame = 0;
function bedK(t) {
  const a = clamp((t - (T_BURN + 0.25)) / 1.2);
  const b = clamp((t - (T_BURN + T_SPREAD + 0.6)) / 1.6);
  return ease(a) * (1 - ease(b));
}
function fireStep(src, t) {
  const out = new Map();
  if (src.size === 0 && !st.hot) return out;
  const last = COLS - 1;
  let anyhot = false;
  for (let r = 0; r < ROWS; r++) {
    const row = HEAT[r], b1 = HEAT[r + 1], b2 = HEAT[r + 2];
    for (let c = 0; c < COLS; c++) {
      const q = rng.random();
      let w = q < 0.27 ? c - 1 : (q > 0.73 ? c + 1 : c);
      if (w < 0) w = 0; else if (w > last) w = last;
      const cl = c > 0 ? c - 1 : 0, cr = c < last ? c + 1 : last;
      const v = (b1[w] * 2 + b1[cl] + b1[cr] + b2[c]) * 0.2 - (0.030 + 0.062 * pyMod(q * 7.0, 1.0));
      row[c] = v > 0 ? v : 0;
    }
  }
  for (const [k, v] of src) {
    const r = Math.floor(k / COLS), c = k % COLS;
    if (v > HEAT[r][c]) HEAT[r][c] = v;
  }
  for (let r = 0; r < ROWS; r++) {
    const row = HEAT[r];
    for (let c = 0; c < COLS; c++) {
      const v = row[c];
      if (v > 0.10) {
        anyhot = true;
        const i = Math.min(10, Math.trunc(v * 10.5));
        const s = FSET[i];
        out.set(keyOf(r, c), [s[(c * 3 + r * 7 + frame) % s.length], LUT[Math.trunc(clamp(v) * 63)]]);
      } else if (v > 0.01) anyhot = true;
    }
  }
  st.hot = anyhot;
  return out;
}
function drawCursor(t, out) {
  const a = clamp((t - T_CUR0) / 0.3);
  const bt = t - T_BURN;
  if (a <= 0 || bt > 1.1) return;
  const [px, py] = cursorPos(t);
  let c0 = Math.floor(px / CW), r0 = Math.floor(py / CH);
  const press = T_CLICK <= t && t < T_CLICK + 0.20;
  if (press) { c0++; r0++; }
  const bk = bt > 0 ? clamp(bt) : 0;
  if (T_CUR0 < t && t < T_CUR1 + 0.15) {
    for (let q = 1; q < 11; q++) {
      const [tx, ty] = cursorPos(t - 0.05 * q);
      const r = Math.floor(ty / CH), c = Math.floor(tx / CW);
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
        const v = (1 - q / 11.0) * 0.8;
        out.set(keyOf(r, c), [q < 4 ? '+' : '.', [0.58 * v, 0.24 * v, 0.95 * v]]);
      }
    }
  }
  for (const [j, i] of CUR_SHAD) {
    const r = r0 + j, c = c0 + i;
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS && bk < 0.5) {
      const under = out.get(keyOf(r, c));
      const ucol = under ? under[1] : BG;
      out.set(keyOf(r, c), [':', mix(ucol, [0.03, 0.01, 0.06], 0.65 * a)]);
    }
  }
  for (const [j, i, g, hh] of CUR_GLOW) {
    const r = r0 + j, c = c0 + i;
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS && hh < 0.7 && bk < 0.6) {
      const v = a * g * (1 - bk) * 0.85;
      out.set(keyOf(r, c), [g > 0.5 ? ':' : '.', [0.55 * v, 0.18 * v, 0.78 * v]]);
    }
  }
  for (const [j, i, hh] of CUR_EDGE) {
    if (hh < bk) continue;
    const r = r0 + j, c = c0 + i;
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
      let col = press ? [1,1,1] : [0.98, 0.86, 1.0];
      if (bk > 0) col = mix(col, LUT[Math.trunc(clamp(0.55 + 0.4 * (1 - hh)) * 63)], clamp(bk * 1.6));
      out.set(keyOf(r, c), ['#', sc(col, a)]);
    }
  }
  for (const [j, i, ch, color, hh] of CUR_FILL) {
    if (hh < bk) continue;
    const r = r0 + j, c = c0 + i;
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
    let col = color;
    if (press) col = mix(col, [1.0, 0.96, 1.0], 0.55);
    if (bk > 0) col = mix(col, LUT[Math.trunc(clamp(0.55 + 0.4 * (1 - hh)) * 63)], clamp(bk * 1.6));
    out.set(keyOf(r, c), [ch, sc(col, a)]);
  }
}
function* ringCells(cx, cy, pad) {
  const r0 = Math.max(0, Math.floor((cy - pad) / CH));
  const r1 = Math.min(ROWS, Math.floor((cy + pad) / CH) + 1);
  const c0 = Math.max(0, Math.floor((cx - pad) / CW));
  const c1 = Math.min(COLS, Math.floor((cx + pad) / CW) + 1);
  for (let r = r0; r < r1; r++) {
    const y = (r + 0.5) * CH;
    for (let c = c0; c < c1; c++) yield [r, c, (c + 0.5) * CW, y];
  }
}
function drawClick(t, dt, out) {
  const a = t - T_CLICK;
  if (!st.click && a >= 0) {
    st.click = true;
    for (let i = 0; i < 52; i++) {
      const ang = rng.uniform(0, 2 * Math.PI), sp = rng.uniform(120, 560) * S;
      bits.push([TGX, TGY, Math.cos(ang) * sp, Math.sin(ang) * sp, 0, rng.uniform(0.5, 1.1)]);
    }
  }
  if (a < 0 || a > 1.2) return;
  if (a < 0.25) {
    const k = a / 0.25, rad = 0.03 * H + 0.05 * H * k;
    for (const [r, c, x, y] of ringCells(TGX, TGY, rad + CW)) {
      const d = hypot(x - TGX, y - TGY);
      if (d < rad) {
        const v = (1 - k) * (1 - d / rad * 0.5);
        const under = out.get(keyOf(r, c));
        const col = mix([1.0, 0.9, 1.0], [0.85, 0.5, 1.0], k);
        out.set(keyOf(r, c), [v > 0.5 ? '@' : '#', under ? mix(under[1], col, clamp(v * 1.3)) : sc(col, v)]);
      }
    }
  }
  const rings = [
    [0.0, [0.65, 0.30, 1.0], [1.0, 0.55, 0.9]],
    [0.13, [0.55, 0.25, 0.95], [1.0, 0.65, 0.95]],
    [0.26, [0.50, 0.30, 1.0], [1.0, 0.85, 1.0]]
  ];
  for (const [d0, c0, c1] of rings) {
    const aa = a - d0;
    if (aa < 0 || aa > 0.9) continue;
    const k = aa / 0.9;
    const rad = 0.02 * H + 0.26 * H * (1 - (1 - k) ** 2.2);
    const th = (1.7 - 1.0 * k) * CW, al = (1 - k) ** 1.2, col = mix(c0, c1, k);
    for (const [r, c, x, y] of ringCells(TGX, TGY, rad + th)) {
      const q = Math.abs(hypot(x - TGX, y - TGY) - rad) / th;
      if (q >= 1) continue;
      const v = (1 - q) * al * 1.5;
      let c2 = sc(col, clamp(v));
      const under = out.get(keyOf(r, c));
      if (under) c2 = mix(under[1], col, clamp(v * 0.85));
      out.set(keyOf(r, c), [q < 0.35 ? 'O' : (q < 0.65 ? 'o' : '.'), c2]);
    }
  }
  if (a < 0.55) {
    const k = a / 0.55;
    const l0 = 0.03 * H + 0.05 * H * k;
    const l1 = 0.06 * H + 0.24 * H * (1 - (1 - k) ** 2);
    const steps = Math.trunc((l1 - l0) / (CW * 0.9)) + 1;
    for (let n = 0; n < 14; n++) {
      const ang = n * 2 * Math.PI / 14 + 0.2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const char = Math.abs(ca) > 0.92 ? '-' : (Math.abs(sa) > 0.92 ? '|' : (ca * sa > 0 ? '\\' : '/'));
      for (let s = 0; s < steps; s++) {
        const f = s / steps, dist = l0 + (l1 - l0) * f;
        const r = Math.floor((TGY + sa * dist) / CH), c = Math.floor((TGX + ca * dist) / CW);
        if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
          const v = (1 - k) * (1 - 0.6 * f);
          out.set(keyOf(r, c), [char, sc(mix([1.0, 0.9, 1.0], [0.7, 0.35, 1.0], f), clamp(v * 1.3))]);
        }
      }
    }
  }
  const alive = [];
  for (const b of bits) {
    b[4] += dt;
    if (b[4] >= b[5]) continue;
    b[2] *= (1 - 2.0 * dt);
    b[3] = b[3] * (1 - 2.0 * dt) + 60 * S * dt;
    b[0] += b[2] * dt; b[1] += b[3] * dt;
    const k = b[4] / b[5], r = Math.floor(b[1] / CH), c = Math.floor(b[0] / CW);
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
      out.set(keyOf(r, c), [k < 0.4 ? '*' : (k < 0.7 ? '+' : '.'), sc(mix([1.0, 0.92, 1.0], [0.62, 0.28, 0.95], k), 1 - 0.5 * k)]);
    }
    alive.push(b);
  }
  bits = alive;
}

// The legacy Canvas parchment has been removed; the scrapbook is the only letter page.
const LETTER_PAGE_COUNT = 3;
let currentLetterPage = 0;
const pagePrevBtn = document.getElementById('pagePrev');
const pageNextBtn = document.getElementById('pageNext');
const stage = document.getElementById('stage');

// Handmade scrapbook pages shown after the original envelope-burning sequence.
const scrapbookRoot = document.getElementById('scrapbook');
const scrapbookWrap = scrapbookRoot.querySelector('.scrapbook-wrap');
const scrapbookPages = Array.from(scrapbookRoot.querySelectorAll('.scrap-page'));
const scrapbookGuide = document.getElementById('scrapbookGuide');
const scrapbookNav = document.getElementById('scrapbookNav');
const scrapbookNavPrev = document.getElementById('scrapbookPrev');
const scrapbookNavNext = document.getElementById('scrapbookNext');
const scrapbookFinish = document.getElementById('scrapbookFinish');
const scrapbookNavCount = document.getElementById('scrapbookNavCount');
const scrapbookEnd = document.getElementById('scrapbookEnd');
const scrapbookBurnFx = document.getElementById('scrapbookBurnFx');
const scrapbookBurnCtx = scrapbookBurnFx.getContext('2d');
let scrapbookVisible = false;
let scrapbookBurning = false;
let scrapbookFinished = false;
let scrapbookUiTimer = 0;
let pageThreePeekTimer = 0;
let pageThreeReturnTimer = 0;
let pageThreeAnimationFrame = 0;
let pageThreeAnimationCancel = null;

// Place the scrapbook sheets exactly over the original parchment area of the
// pixel-art composition. The canvas stays visible, preserving the galaxy and
// the original rose on the right side.
function positionScrapbook() {
  const canvasRect = canvas.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  if (!canvasRect.width || !canvasRect.height) return;
  // Match the revealed scrapbook to the exact page area reserved in the
  // original canvas composition. The mobile frame stays a little wider for
  // comfortable reading, while both versions share the same vertical bounds.
  const narrow = canvasRect.width < 480;
  const pageFrame = narrow
    ? { left: 0.055, top: 0.07, right: 0.315, bottom: 0.07 }
    : { left: 0.075, top: 0.07, right: 0.345, bottom: 0.07 };
  // Scale the complete scrapbook after layout, preserving the exact internal
  // positions and proportions of every word, sticker, note and page element.
  const scrapbookScale = narrow ? 1.09 : 1.17;
  scrapbookWrap.style.scale = String(scrapbookScale);
  scrapbookWrap.style.transformOrigin = '50% 50%';
  scrapbookEnd.style.scale = String(scrapbookScale);
  scrapbookEnd.style.transformOrigin = '50% 50%';
  const left = canvasRect.left - stageRect.left + canvasRect.width * pageFrame.left;
  const top = canvasRect.top - stageRect.top + canvasRect.height * pageFrame.top;
  const width = canvasRect.width * (1 - pageFrame.left - pageFrame.right);
  const height = canvasRect.height * (1 - pageFrame.top - pageFrame.bottom);
  scrapbookWrap.style.left = `${left}px`;
  scrapbookWrap.style.top = `${top}px`;
  scrapbookWrap.style.width = `${width}px`;
  scrapbookWrap.style.height = `${height}px`;
  scrapbookWrap.style.minHeight = '0px';

  // A separate local black backing sits behind the page and remains in place
  // as the page burns. It masks the underlying art only within the paper area.
  const visualWidth = width * scrapbookScale;
  const visualHeight = height * scrapbookScale;
  const visualLeft = left - (visualWidth - width) / 2;
  const visualTop = top - (visualHeight - height) / 2;
  scrapbookRoot.style.setProperty('--scrapbook-backdrop-left', `${visualLeft}px`);
  scrapbookRoot.style.setProperty('--scrapbook-backdrop-top', `${visualTop}px`);
  scrapbookRoot.style.setProperty('--scrapbook-backdrop-width', `${visualWidth}px`);
  scrapbookRoot.style.setProperty('--scrapbook-backdrop-height', `${visualHeight}px`);

  // The ending copy must occupy the same exact page rectangle that was just burned.
  // Using the measured paper bounds prevents it from drifting outside the canvas
  // animation area on wide screens or narrow mobile layouts.
  scrapbookEnd.style.left = `${left}px`;
  scrapbookEnd.style.top = `${top}px`;
  scrapbookEnd.style.width = `${width}px`;
  scrapbookEnd.style.height = `${height}px`;
  scrapbookEnd.style.right = 'auto';
  scrapbookEnd.style.bottom = 'auto';
}
let scrapbookPageIndex = 0;
let scrapbookTurning = false;
let scrapbookTurnTimer = 0;

function positionScrapbookControls() {
  const rect=canvas.getBoundingClientRect();
  const stageRect=stage.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  // Keep the controls in the open area beside the enlarged paper. The page
  // itself is scaled as a single object; only this separate control strip is
  // nudged enough to avoid overlapping its enlarged right edge.
  scrapbookGuide.style.display='none';
  const wrapRect = scrapbookWrap.getBoundingClientRect();
  const narrow = rect.width < 480;
  const navWidth = rect.width * (narrow ? 0.25 : 0.292);
  const desiredLeft = wrapRect.right - stageRect.left + rect.width * 0.012;
  const maxLeft = rect.left - stageRect.left + rect.width * 0.985 - navWidth;
  const minLeft = rect.left - stageRect.left + rect.width * 0.62;
  scrapbookNav.style.left=`${Math.max(minLeft, Math.min(desiredLeft, maxLeft))}px`;
  scrapbookNav.style.top=`${rect.top-stageRect.top+rect.height*.842}px`;
  scrapbookNav.style.width=`${navWidth}px`;
  scrapbookNav.style.minHeight=`${Math.max(32,rect.height*.052)}px`;
}
function updatePageScrollIndicator(page) {
  const track = page.querySelector('.page-scroll-track');
  if (!track) return;
  const thumb = track.querySelector('.page-scroll-thumb');
  const scrollRange = page.scrollHeight - page.clientHeight;
  if (scrollRange <= 2 || !page.clientHeight) {
    track.hidden = true;
    return;
  }
  track.hidden = false;
  const trackHeight = track.clientHeight;
  const thumbHeight = Math.min(trackHeight, Math.max(22, trackHeight * page.clientHeight / page.scrollHeight));
  const thumbTravel = Math.max(0, trackHeight - thumbHeight);
  const progress = Math.min(1, Math.max(0, page.scrollTop / scrollRange));
  thumb.style.height = `${thumbHeight}px`;
  thumb.style.transform = `translateY(${thumbTravel * progress}px)`;
}
function cancelPageThreePeek() {
  window.clearTimeout(pageThreePeekTimer);
  window.clearTimeout(pageThreeReturnTimer);
  if (pageThreeAnimationCancel) pageThreeAnimationCancel();
  pageThreePeekTimer = 0;
  pageThreeReturnTimer = 0;
}
function animatePageScroll(page, destination, duration) {
  if (pageThreeAnimationCancel) pageThreeAnimationCancel();
  const startTop = page.scrollTop;
  const distance = destination - startTop;
  if (Math.abs(distance) < 1) return Promise.resolve();
  return new Promise(resolve => {
    let startTime = 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (pageThreeAnimationFrame) cancelAnimationFrame(pageThreeAnimationFrame);
      pageThreeAnimationFrame = 0;
      pageThreeAnimationCancel = null;
      resolve();
    };
    pageThreeAnimationCancel = finish;
    const step = timestamp => {
      if (finished) return;
      if (!startTime) startTime = timestamp;
      const progress = Math.min(1, (timestamp - startTime) / duration);
      // Sine easing starts and stops gently, avoiding a sudden lurch.
      const eased = -(Math.cos(Math.PI * progress) - 1) / 2;
      page.scrollTop = startTop + distance * eased;
      if (progress < 1) {
        pageThreeAnimationFrame = requestAnimationFrame(step);
      } else {
        finish();
      }
    };
    pageThreeAnimationFrame = requestAnimationFrame(step);
  });
}
function schedulePageThreePeek(page) {
  cancelPageThreePeek();
  pageThreePeekTimer = window.setTimeout(async () => {
    if (!scrapbookVisible || scrapbookBurning || scrapbookFinished || scrapbookPageIndex !== 2 || !page.classList.contains('active')) return;
    const scrollRange = Math.max(0, page.scrollHeight - page.clientHeight);
    if (scrollRange < 35 || page.scrollTop > 2) return;
    // A small, slow preview hints at the extra content without startling the reader.
    const peekDistance = Math.min(scrollRange, Math.max(28, Math.min(58, page.clientHeight * .09)));
    pageThreePeekTimer = 0;
    await animatePageScroll(page, peekDistance, 2600);
    if (!scrapbookVisible || scrapbookBurning || scrapbookFinished || scrapbookPageIndex !== 2 || !page.classList.contains('active')) return;
    pageThreeReturnTimer = window.setTimeout(async () => {
      if (scrapbookVisible && !scrapbookBurning && !scrapbookFinished && scrapbookPageIndex === 2 && page.classList.contains('active')) {
        await animatePageScroll(page, 0, 2600);
      }
      pageThreeReturnTimer = 0;
    }, 650);
  }, 2400);
}

function updateScrapbookControls() {
  const isFirst=scrapbookPageIndex===0;
  const isLast=scrapbookPageIndex===scrapbookPages.length-1;
  scrapbookPages.forEach((page,i)=>{
    const prev=page.querySelector('[data-prev]');
    const next=page.querySelector('[data-next]');
    const count=page.querySelector('[data-count]');
    if(prev) prev.hidden=i===0;
    if(next) next.hidden=i===scrapbookPages.length-1;
    if(count) count.textContent=`${String(i+1).padStart(2,'0')} / ${String(scrapbookPages.length).padStart(2,'0')}`;
  });
  scrapbookNavPrev.hidden=isFirst;
  scrapbookNavNext.hidden=isLast;
  scrapbookFinish.hidden=!isLast;
  scrapbookNavCount.textContent=`${String(scrapbookPageIndex+1).padStart(2,'0')} / ${String(scrapbookPages.length).padStart(2,'0')}`;
}
function showScrapbookGuideThenNav() {
  if (!scrapbookVisible || scrapbookBurning || scrapbookFinished) return;
  window.clearTimeout(scrapbookUiTimer);
  positionScrapbookControls();
  scrapbookGuide.style.display='none';
  updateScrapbookControls();
  scrapbookNav.style.display='grid';
}

function flipScrapbookPage(direction) {
  if (!scrapbookVisible || scrapbookTurning || scrapbookBurning || scrapbookFinished) return;
  cancelPageThreePeek();
  const targetIndex = scrapbookPageIndex + direction;
  if (targetIndex < 0 || targetIndex >= scrapbookPages.length) return;
  scrapbookTurning = true;
  const current = scrapbookPages[scrapbookPageIndex];
  const target = scrapbookPages[targetIndex];
  const forward = direction > 0;
  // Each new page opens at the top, with its scroll indicator in the starting position.
  target.scrollTop = 0;
  target.classList.remove('settled');
  current.classList.remove('active');
  current.classList.add(forward ? 'turn-out-forward' : 'turn-out-back');
  target.classList.add('active', forward ? 'turn-in-forward' : 'turn-in-back');
  scrapbookPageIndex = targetIndex;
  currentLetterPage = targetIndex;
  updateScrapbookControls();
  requestAnimationFrame(() => updatePageScrollIndicator(target));
  showScrapbookGuideThenNav();
  scrapbookRoot.setAttribute('aria-label', `Birthday scrapbook page ${targetIndex + 1} of ${scrapbookPages.length}`);
  window.clearTimeout(scrapbookTurnTimer);
  scrapbookTurnTimer = window.setTimeout(() => {
    current.classList.remove('turn-out-forward', 'turn-out-back');
    target.classList.remove('turn-in-forward', 'turn-in-back');
    target.classList.add('settled');
    scrapbookTurning = false;
    if (targetIndex === 2) schedulePageThreePeek(target);
  }, 720);
}

function revealScrapbook() {
  if (scrapbookVisible) return;
  scrapbookVisible = true;
  scrapbookRoot.classList.remove('is-finished');
  scrapbookBurning = false;
  scrapbookFinished = false;
  scrapbookPageIndex = 0;
  currentLetterPage = 0;
  scrapbookWrap.classList.remove('is-burning');
  scrapbookWrap.style.clipPath='';
  scrapbookWrap.style.display='';
  scrapbookBurnFx.style.display='none';
  scrapbookBurnCtx.clearRect(0,0,scrapbookBurnFx.width,scrapbookBurnFx.height);
  scrapbookEnd.classList.remove('is-visible');
  scrapbookEnd.setAttribute('aria-hidden','true');
  updateScrapbookControls();
  positionScrapbook();
  scrapbookRoot.setAttribute('aria-hidden', 'false');
  scrapbookRoot.classList.add('is-visible');
  // Keep the original canvas visible behind the scrapbook: its galaxy, paper
  // edge, pixel lighting and right-side rose are part of the final composition.
  pagePrevBtn.style.display = 'none';
  pageNextBtn.style.display = 'none';
  showScrapbookGuideThenNav();
}

scrapbookPages.forEach(page => {
  const prev = page.querySelector('[data-prev]');
  const next = page.querySelector('[data-next]');
  page.addEventListener('scroll', () => updatePageScrollIndicator(page), { passive: true });
  if (page.classList.contains('page-three')) {
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(type => {
      page.addEventListener(type, cancelPageThreePeek, { passive: true });
    });
  }
  if (prev) prev.addEventListener('click', () => flipScrapbookPage(-1));
  if (next) next.addEventListener('click', () => flipScrapbookPage(1));
});
scrapbookNavPrev.addEventListener('click',()=>flipScrapbookPage(-1));
scrapbookNavNext.addEventListener('click',()=>flipScrapbookPage(1));
function positionScrapbookBurnFx() {
  const wrapRect=scrapbookWrap.getBoundingClientRect();
  const rootRect=scrapbookRoot.getBoundingClientRect();
  const dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1));
  scrapbookBurnFx.style.left=`${wrapRect.left-rootRect.left}px`;
  scrapbookBurnFx.style.top=`${wrapRect.top-rootRect.top}px`;
  scrapbookBurnFx.style.width=`${wrapRect.width}px`;
  scrapbookBurnFx.style.height=`${wrapRect.height}px`;
  scrapbookBurnFx.width=Math.max(1,Math.round(wrapRect.width*dpr));
  scrapbookBurnFx.height=Math.max(1,Math.round(wrapRect.height*dpr));
  scrapbookBurnCtx.setTransform(dpr,0,0,dpr,0,0);
  scrapbookBurnCtx.imageSmoothingEnabled=false;

  // Only the flame edge is rendered here; the live galaxy remains below it.
  return {width:wrapRect.width,height:wrapRect.height};
}
function finishScrapbook() {
  if (!scrapbookVisible || scrapbookPageIndex!==scrapbookPages.length-1 || scrapbookBurning || scrapbookFinished) return;
  cancelPageThreePeek();
  scrapbookBurning=true;
  window.clearTimeout(scrapbookUiTimer);
  scrapbookGuide.style.display='none';
  scrapbookNav.style.display='none';
  scrapbookWrap.classList.add('is-burning');
  scrapbookBurnFx.style.display='block';
  const {width,height}=positionScrapbookBurnFx();
  const burnRng=new PythonRandom(19072026);
  const particles=[];
  const duration=2850;
  const started=performance.now();
  let last=started;
  const segments=42;
  function edgeAt(xNorm,progress){
    const wobble=(Math.sin(xNorm*31+progress*15)*.52+Math.sin(xNorm*73-progress*10)*.30+Math.sin(xNorm*13+progress*25)*.18);
    return Math.max(0,Math.min(height,height*(1-progress)+wobble*height*.026*(1-progress)));
  }
  function frame(now){
    if(!scrapbookBurning)return;
    const raw=clamp((now-started)/duration);
    const progress=ease(raw);
    const previousFrame=last;
    const dt=Math.min(.06,(now-last)/1000);last=now;
    const points=[];
    for(let i=0;i<=segments;i++){
      const xn=i/segments;
      points.push([xn*width,edgeAt(xn,progress)]);
    }
    // The sheet itself is removed along a naturally uneven, advancing edge.
    const polygon=['0% 0%','100% 0%',...points.slice().reverse().map(([x,y])=>`${(x/width*100).toFixed(2)}% ${(y/height*100).toFixed(2)}%`)];
    scrapbookWrap.style.clipPath=`polygon(${polygon.join(',')})`;

    const g=scrapbookBurnCtx;
    g.clearRect(0,0,width,height);
    // A narrow charcoal rim, a red-orange flame body and tiny hot pixels.
    for(let x=0;x<width;x+=4){
      const xn=x/width, y=edgeAt(xn,progress);
      const flicker=Math.sin(x*.19+now*.032)+Math.sin(x*.071-now*.025);
      const tip=3+Math.abs(flicker)*4+burnRng.random()*3;
      g.fillStyle='rgba(35,15,10,.88)';g.fillRect(x,y-4,4,7);
      g.fillStyle='rgba(125,39,18,.96)';g.fillRect(x,y-3-tip*.28,3,tip+4);
      if((Math.floor(x/4)+Math.floor(now/65))%3!==0){
        g.fillStyle='rgba(255,91,24,.96)';g.fillRect(x+1,y-2-tip*.48,2,tip+3);
      }
      if((Math.floor(x/4)+Math.floor(now/42))%5===0){
        g.fillStyle='rgba(255,190,72,.98)';g.fillRect(x+1,y-3-tip*.65,2,Math.max(3,tip*.58));
        g.fillStyle='rgba(255,241,183,.98)';g.fillRect(x+1,y-4-tip*.65,1,2);
      }
      // Scorched dark flecks left just above the glowing edge.
      if((Math.floor(x/4)+Math.floor(now/110))%4===0){g.fillStyle='rgba(39,20,14,.86)';g.fillRect(x,y-9,4,3);}
    }
    // Ember particles lift from the entire width of the burning page.
    if(raw<.96 && Math.floor(now/32)!==Math.floor(previousFrame/32)){
      for(let i=0;i<4;i++){
        const x=burnRng.uniform(0,width), y=edgeAt(x/width,progress);
        particles.push({x,y,vx:burnRng.uniform(-18,18),vy:-burnRng.uniform(24,86),age:0,life:burnRng.uniform(.45,1.15),size:burnRng.randrange(1,4),gold:burnRng.random()<.46});
      }
    }
    const living=[];
    for(const p of particles){
      p.age+=dt;if(p.age>=p.life)continue;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=42*dt;
      const fade=1-p.age/p.life;
      g.globalAlpha=fade;
      g.fillStyle=p.gold?'#ffd477':'#ff6a29';
      g.fillRect(Math.round(p.x),Math.round(p.y),p.size,p.size+1);
      if(p.size>2&&fade>.5){g.fillStyle='#fff0b0';g.fillRect(Math.round(p.x),Math.round(p.y),1,1);}
      living.push(p);
    }
    g.globalAlpha=1;
    particles.length=0;particles.push(...living);
    if(raw<1){requestAnimationFrame(frame);return;}
    scrapbookWrap.style.clipPath='polygon(0 0,100% 0,100% 0,0 0)';
    scrapbookWrap.style.display='none';
    scrapbookBurnFx.style.display='none';
    g.clearRect(0,0,width,height);
    scrapbookBurning=false;
    scrapbookFinished=true;
    // The page-only dark backing fades away as the final galaxy scene appears.
    scrapbookRoot.classList.add('is-finished');
    scrapbookEnd.setAttribute('aria-hidden','false');
    scrapbookEnd.classList.add('is-visible');
  }
  requestAnimationFrame(frame);
}
scrapbookFinish.addEventListener('click',finishScrapbook);

window.addEventListener('keydown', event => {
  if (!scrapbookVisible) return;
  if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); flipScrapbookPage(1); }
  if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); flipScrapbookPage(-1); }
});

let scrapPointerStart = null;
scrapbookRoot.addEventListener('pointerdown', event => {
  scrapPointerStart = [event.clientX, event.clientY];
});
scrapbookRoot.addEventListener('pointerup', event => {
  if (!scrapPointerStart) return;
  const dx = event.clientX - scrapPointerStart[0];
  const dy = event.clientY - scrapPointerStart[1];
  scrapPointerStart = null;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 65) flipScrapbookPage(dx < 0 ? 1 : -1);
});

function updatePageNav(visible) {
  if (!visible) {
    pagePrevBtn.style.display = 'none';
    pageNextBtn.style.display = 'none';
    return;
  }
  const rect = canvas.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const top = rect.top - stageRect.top + rect.height * 0.875;
  const height = Math.max(25, rect.height * 0.055);
  const width = Math.max(38, Math.min(66, rect.width * 0.145));
  pagePrevBtn.style.left = `${rect.left - stageRect.left + rect.width * 0.665}px`;
  pagePrevBtn.style.top = `${top}px`;
  pagePrevBtn.style.width = `${width}px`;
  pagePrevBtn.style.height = `${height}px`;
  pageNextBtn.style.left = `${rect.left - stageRect.left + rect.width * 0.825}px`;
  pageNextBtn.style.top = `${top}px`;
  pageNextBtn.style.width = `${width}px`;
  pageNextBtn.style.height = `${height}px`;
  pagePrevBtn.style.display = currentLetterPage > 0 ? 'flex' : 'none';
  pageNextBtn.style.display = currentLetterPage < LETTER_PAGE_COUNT - 1 ? 'flex' : 'none';
}

function changeLetterPage(delta) {
  const next = clamp(currentLetterPage + delta, 0, LETTER_PAGE_COUNT - 1);
  if (next === currentLetterPage) return;
  currentLetterPage = next;
  updatePageNav(true);
}
pagePrevBtn.addEventListener('click', () => changeLetterPage(-1));
pageNextBtn.addEventListener('click', () => changeLetterPage(1));

function drawDetailedWhiteLily(t) {
  const cx = 0.815 * W + Math.sin(t * 0.42) * 0.45 * CW;
  const cy = 0.395 * H;
  const R = 0.091 * H;
  const stemBottom = 0.815 * H;
  const darkGreen = [0.025, 0.105, 0.045];
  const leafGreen = [0.15, 0.43, 0.19];
  const paleGreen = [0.34, 0.56, 0.29];
  const cells = new Map();
  const c0 = Math.max(0, Math.floor((cx - 1.52 * R) / CW));
  const c1 = Math.min(COLS - 1, Math.ceil((cx + 1.52 * R) / CW));
  const r0 = Math.max(0, Math.floor((cy - 1.42 * R) / CH));
  const r1 = Math.min(ROWS - 1, Math.ceil(stemBottom / CH));
  const put = (r,c,ch,col,priority=1) => {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS || !ch) return;
    const key = keyOf(r,c), old = cells.get(key);
    if (!old || priority >= old[3]) cells.set(key,[r,c,ch,col,priority]);
  };
  const distanceToSegment = (x,y,x1,y1,x2,y2) => {
    const dx=x2-x1,dy=y2-y1,q=dx*dx+dy*dy||1;
    const u=clamp(((x-x1)*dx+(y-y1)*dy)/q);
    return hypot(x-(x1+u*dx),y-(y1+u*dy));
  };
  const stemX = y => cx + 0.045 * R * Math.sin((y-cy)/(0.55*H)*Math.PI*1.5);

  // Leaves and stem first, so the broad petals sit naturally in front.
  for (let r=r0;r<=r1;r++) {
    const y=(r+0.5)*CH;
    for(let c=c0;c<=c1;c++) {
      const x=(c+0.5)*CW;
      const sx=stemX(y);
      if (y>cy+0.20*R && y<stemBottom && Math.abs(x-sx)<0.058*R) {
        const shade=clamp(0.52+(x-sx)/(0.12*R));
        put(r,c,Math.abs(x-sx)<0.022*R?':':'|',mix(darkGreen,leafGreen,shade),1);
      }
      const leaves=[
        [cx,cy+1.52*R,148,1.48*R,.235*R,-.095],
        [cx,cy+2.20*R,30,1.55*R,.235*R,.10],
        [cx,cy+2.80*R,154,1.05*R,.17*R,-.07],
        [cx,cy+3.08*R,24,.92*R,.16*R,.07]
      ];
      for (const [ax,ay,angle,length,width,bend] of leaves) {
        const hit=leafHit(x,y,ax,ay,angle,length,width,bend);
        if(hit){
          const [u,side]=hit;
          const light=clamp(.32+.58*(1-Math.abs(side))+.08*Math.sin(u*12));
          const color=mix(darkGreen,light>0.72?paleGreen:leafGreen,light);
          const ch=Math.abs(side)<.075?':':(side<0?'#':'%');
          put(r,c,ch,color,2);
        }
      }
      // Three pointed sepals peek from behind the lily petals.
      const sepals=[[-.05,.12,218,.77*R,.105*R,-.08],[.04,.12,-38,.78*R,.105*R,.08],[0,.12,90,.60*R,.10*R,0]];
      for(const [ox,oy,a,l,w,b] of sepals){
        const hit=leafHit(x,y,cx+ox*R,cy+oy*R,a,l,w,b);
        if(hit){const [u,side]=hit;put(r,c,Math.abs(side)<.08?':':(side<0?'/':'\\'),mix(darkGreen,paleGreen,clamp(.40+.42*(1-Math.abs(side)))),3);}
      }
    }
  }

  // Six rounded, elongated ivory petals with curved shoulders. The varying
  // lengths and overlaps give the lily a soft trumpet-like bloom, not a star.
  const petals=[
    {a:-Math.PI/2,L:1.05,w:.255,shade:0},
    {a:-.43,L:1.02,w:.245,shade:1},
    {a: .56,L:1.00,w:.255,shade:2},
    {a: Math.PI/2,L:.96,w:.245,shade:1},
    {a: 2.55,L:1.00,w:.255,shade:2},
    {a: 3.62,L:1.02,w:.245,shade:0}
  ];
  for(let r=r0;r<=Math.min(ROWS-1,Math.ceil((cy+1.18*R)/CH));r++){
    const y=(r+.5)*CH;
    for(let c=c0;c<=c1;c++){
      const x=(c+.5)*CW,dx=x-cx,dy=y-cy;
      let best=null;
      for(let i=0;i<petals.length;i++){
        const p=petals[i],ca=Math.cos(p.a),sa=Math.sin(p.a);
        const along=dx*ca+dy*sa;
        const across=-dx*sa+dy*ca;
        const u=along/(p.L*R);
        if(u<.015||u>.995)continue;
        const curve=(i%2===0?1:-1)*.055*R*Math.sin(Math.PI*u);
        const side=across-curve;
        const taper=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.72);
        const half=p.w*R*taper*(.86+.14*u);
        if(half<=0||Math.abs(side)>half)continue;
        const edge=Math.abs(side)/half;
        if(!best||edge<best.edge)best={u,side,edge,index:i,shade:p.shade};
      }
      if(best){
        const edge=best.edge;
        const grain=.035*Math.sin(best.u*16+best.index*1.7)+.025*Math.cos((x-y)*.07);
        const shade=clamp(.94-.34*edge+grain);
        const palettes=[
          [[.70,.66,.61],[1.0,.98,.91]],
          [[.77,.72,.67],[.98,.96,.89]],
          [[.73,.68,.64],[1.0,.99,.95]]
        ];
        const col=mix(palettes[best.shade][0],palettes[best.shade][1],shade);
        let ch=edge>.87?'.':(Math.abs(best.side)<.035*R?':':'*');
        // Fine central veins and soft pink freckles near the petal bases.
        if(Math.abs(best.side)<.025*R && best.u>.14 && best.u<.93) ch=best.u>.72?'.':':';
        const freckle=Math.sin(x*.31+best.index*13)*Math.cos(y*.27-best.index*5);
        let finalCol=col;
        if(best.u<.36 && freckle>.58){finalCol=mix(col,[.84,.60,.60],.40);ch='.';}
        put(r,c,ch,finalCol,5+best.index*.01);
      }
    }
  }

  // Pale green pistil, six fine filaments, and golden anthers add botanical detail.
  const filamentEnds=[
    [cx-.34*R,cy-.34*R],[cx-.17*R,cy-.48*R],[cx+.05*R,cy-.50*R],
    [cx+.27*R,cy-.39*R],[cx+.39*R,cy-.16*R],[cx+.02*R,cy+.24*R]
  ];
  for(const [ex,ey] of filamentEnds){
    for(let r=r0;r<=r1;r++){
      const y=(r+.5)*CH;
      if(y<cy-.58*R||y>cy+.36*R)continue;
      for(let c=c0;c<=c1;c++){
        const x=(c+.5)*CW;
        const d=distanceToSegment(x,y,cx,cy,ex,ey);
        if(d<.023*R)put(r,c,':',[.78,.66,.43],8);
      }
    }
    for(let r=r0;r<=r1;r++){
      const y=(r+.5)*CH;
      for(let c=c0;c<=c1;c++){
        const x=(c+.5)*CW;
        const q=((x-ex)/(.075*R))**2+((y-ey)/(.045*R))**2;
        if(q<1)put(r,c,q<.35?'@':'.',mix([.69,.37,.12],[1,.83,.43],1-q*.5),9);
      }
    }
  }
  for(let r=r0;r<=r1;r++){
    const y=(r+.5)*CH;
    for(let c=c0;c<=c1;c++){
      const x=(c+.5)*CW,dx=x-cx,dy=y-cy;
      const center=(dx/(.15*R))**2+(dy/(.13*R))**2;
      if(center<1)put(r,c,center<.32?'@':'%',mix([.28,.39,.17],[.75,.72,.44],1-center*.55),10);
    }
  }

  ctx.font=BASE_CANVAS_FONT;
  for(const [r,c,ch,col] of cells.values()){
    ctx.fillStyle=hexc(col);
    ctx.fillText(ch,(c+.5)*CW,(r+.5)*CH);
  }
}

function drawAlternateFlower(pageIndex, t) {
  if (pageIndex === 3) { drawDetailedWhiteLily(t); return; }
  // Page two retains the original detailed sunflower cell rendering.
  const cx = 0.815 * W;
  const cy = 0.395 * H;
  const R = 0.088 * H;
  const stemBottom = 0.815 * H;
  const greenDark = [0.035, 0.16, 0.075];
  const greenLight = [0.20, 0.52, 0.25];
  const flowerCells = [];
  const c0 = Math.max(0, Math.floor((cx - 1.45 * R) / CW));
  const c1 = Math.min(COLS - 1, Math.ceil((cx + 1.45 * R) / CW));
  const r0 = Math.max(0, Math.floor((cy - 1.35 * R) / CH));
  const r1 = Math.min(ROWS - 1, Math.ceil(stemBottom / CH));
  for (let r=r0;r<=r1;r++) {
    const y=(r+.5)*CH;
    for(let c=c0;c<=c1;c++) {
      const x=(c+.5)*CW, dx=x-cx, dy=y-cy;
      let ch='',col=null;
      if(y>cy+.64*R && y<stemBottom && Math.abs(x-cx)<.72*CW){
        col=mix(greenDark,greenLight,clamp(.52+(x-cx)/(1.5*CW)));
        ch=(r%3===0)?':':'|';
      }
      const leafSpecs=[
        [cx-.02*H,cy+2.55*R,-148,1.65*R,.34*R,-.12],
        [cx+.02*H,cy+3.35*R,-30,1.85*R,.36*R,.12]
      ];
      for(const [ax,ay,angle,length,width,bend] of leafSpecs){
        const hit=leafHit(x,y,ax,ay,angle,length,width,bend);
        if(hit){
          const [u,side]=hit;
          col=mix(greenDark,greenLight,clamp(.38+.50*(1-Math.abs(side))+.10*Math.sin(u*9)));
          ch=Math.abs(side)<.075?':':(side<0?'#':'%');
        }
      }
      let petal=null;
      for(let i=0;i<14;i++){
        const a=(i/14)*Math.PI*2-Math.PI/2;
        const along=dx*Math.cos(a)+dy*Math.sin(a);
        const across=-dx*Math.sin(a)+dy*Math.cos(a);
        const q=((along-.64*R)/(.47*R))**2+(across/(.185*R))**2;
        if(q<=1&&(!petal||q<petal.q))petal={q,along,across};
      }
      if(petal){
        const edge=Math.sqrt(petal.q);
        col=mix([.72,.29,.035],[1,.82,.20],clamp(1-edge*.48));
        ch=Math.abs(petal.across)<.045*R?':':(edge>.82?'.':'*');
      }
      if(hypot(dx,dy)<.405*R){
        const grain=Math.sin((x+y)*.39)*Math.cos((x-y)*.31);
        col=mix([.20,.075,.025],[.53,.25,.065],clamp(.48+grain*.42));
        ch=grain>.22?'#':(grain<-.18?'.':'%');
        if(hypot(dx,dy)<.11*R){col=[.78,.48,.12];ch='*';}
      }
      if(ch&&col)flowerCells.push([r,c,ch,col]);
    }
  }
  ctx.font=BASE_CANVAS_FONT;
  for(const [r,c,ch,col] of flowerCells){ctx.fillStyle=hexc(col);ctx.fillText(ch,(c+.5)*CW,(r+.5)*CH);}
}

// Multi-shape pixel fireworks. Their paths are deterministic, but sizes,
// colours and silhouettes vary from burst to burst.
const fireworkRng = new PythonRandom(19071926);
const fireworkBursts = [];
const FIREWORK_PALETTE = [
  [1.00, 0.30, 0.52], [1.00, 0.62, 0.16], [0.76, 0.38, 1.00],
  [1.00, 0.35, 0.78], [0.22, 0.78, 0.74], [0.98, 0.45, 0.24],
  [0.98, 0.78, 0.34]
];
let fxClock = performance.now() / 1000;
let nextAutoFireworkAt = fxClock + 0.85;

function heartOutlinePoint(theta) {
  const x = 16 * Math.sin(theta) ** 3;
  const y = 13 * Math.cos(theta) - 5 * Math.cos(2 * theta) - 2 * Math.cos(3 * theta) - Math.cos(4 * theta);
  return [x / 17, -y / 17];
}
function spawnFirework(x, y, requestedShape = null, requestedSize = null) {
  const shapes = ['burst', 'burst', 'heart', 'star', 'ring', 'willow'];
  const shape = requestedShape || shapes[fireworkRng.randrange(shapes.length)];
  const size = requestedSize || fireworkRng.uniform(0.62, 1.48);
  const count = shape === 'heart' ? 54 : (shape === 'star' ? 50 : (shape === 'ring' ? 42 : 34 + fireworkRng.randrange(15)));
  const phase = fireworkRng.uniform(0, Math.PI * 2);
  const particles = [];

  for (let i = 0; i < count; i++) {
    const u = i / count;
    const angle = phase + u * Math.PI * 2;
    let nx = Math.cos(angle), ny = Math.sin(angle);
    let radius = 1;
    if (shape === 'heart') {
      [nx, ny] = heartOutlinePoint(u * Math.PI * 2);
    } else if (shape === 'star') {
      radius = (i % 2 === 0) ? 1.0 : 0.46;
    } else if (shape === 'willow') {
      radius = fireworkRng.uniform(0.62, 1.08);
    } else if (shape === 'burst') {
      radius = fireworkRng.uniform(0.76, 1.12);
    }

    const jitter = shape === 'heart' ? 0.012 : 0.035;
    const scale = size * H * fireworkRng.uniform(0.27, 0.39);
    const color = FIREWORK_PALETTE[fireworkRng.randrange(FIREWORK_PALETTE.length)];
    const life = shape === 'willow' ? fireworkRng.uniform(1.0, 1.42) : fireworkRng.uniform(0.78, 1.18);
    particles.push({
      vx: (nx * radius + fireworkRng.uniform(-jitter, jitter)) * scale,
      vy: (ny * radius + fireworkRng.uniform(-jitter, jitter)) * scale,
      gravity: (shape === 'willow' ? 0.42 : 0.095) * H * fireworkRng.uniform(0.78, 1.18),
      life,
      color,
      trail: shape === 'willow'
    });
  }

  fireworkBursts.push({ x, y, born: fxClock, particles, shape, size, color: FIREWORK_PALETTE[fireworkRng.randrange(FIREWORK_PALETTE.length)] });
  if (fireworkBursts.length > 22) fireworkBursts.shift();
}
function drawFireworks(out) {
  if (fxClock >= nextAutoFireworkAt) {
    const finale = scrapbookVisible;
    // Keep some bursts in the exposed galaxy to the right of the parchment,
    // with a few near the upper/lower margins so the flower stays readable.
    const x = W * (finale ? fireworkRng.uniform(0.69, 0.96) : fireworkRng.uniform(0.10, 0.90));
    const y = finale
      ? H * (fireworkRng.random() < 0.5 ? fireworkRng.uniform(0.08, 0.24) : fireworkRng.uniform(0.78, 0.94))
      : H * fireworkRng.uniform(0.10, 0.66);
    spawnFirework(x, y, null, finale ? fireworkRng.uniform(0.88, 1.42) : null);
    // Sometimes two differently sized silhouettes bloom together.
    if (fireworkRng.random() < (finale ? 0.42 : 0.30)) {
      const dx = fireworkRng.uniform(-0.10, 0.10) * W;
      const dy = fireworkRng.uniform(-0.08, 0.08) * H;
      const companionShapes = ['heart', 'star', 'ring', 'burst'];
      spawnFirework(clamp((x + dx) / W, finale ? 0.68 : 0.08, 0.97) * W, clamp((y + dy) / H, 0.06, 0.96) * H,
        companionShapes[fireworkRng.randrange(companionShapes.length)], fireworkRng.uniform(0.55, finale ? 1.02 : 0.82));
    }
    nextAutoFireworkAt = fxClock + (finale ? fireworkRng.uniform(0.72, 1.38) : fireworkRng.uniform(1.0, 2.05));
  }

  const alive = [];
  for (const burst of fireworkBursts) {
    const age = fxClock - burst.born;
    if (age > 1.55) continue;
    if (age < 0.13) {
      const cr = Math.floor(burst.y / CH), cc = Math.floor(burst.x / CW);
      if (cr >= 0 && cr < ROWS && cc >= 0 && cc < COLS) {
        out.set(keyOf(cr, cc), ['*', mix(BG, burst.color, 0.95 - age * 2.0)]);
      }
    }
    for (const p of burst.particles) {
      if (age >= p.life) continue;
      const x = burst.x + p.vx * age;
      const y = burst.y + p.vy * age + 0.5 * p.gravity * age * age;
      const r = Math.floor(y / CH), c = Math.floor(x / CW);
      if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
      const fade = 1 - age / p.life;
      const ch = fade > 0.72 ? '*' : (fade > 0.36 ? '+' : '.');
      const col = mix(BG, p.color, 0.30 + 0.70 * fade);
      out.set(keyOf(r, c), [ch, col]);
      if (p.trail && age > 0.08) {
        const tx = x - p.vx * 0.045, ty = y - p.vy * 0.045;
        const tr = Math.floor(ty / CH), tc = Math.floor(tx / CW);
        if (tr >= 0 && tr < ROWS && tc >= 0 && tc < COLS && fade > 0.25) {
          out.set(keyOf(tr, tc), ['.', mix(BG, p.color, fade * 0.48)]);
        }
      }
    }
    alive.push(burst);
  }
  fireworkBursts.length = 0;
  fireworkBursts.push(...alive);
}

function render(t, dt) {
  ctx.clearRect(0, 0, W, H);
  // Keep the pixel-art canvas alive after the scrapbook appears so the galaxy,
  // tiny falling background pixels, fireworks and the page-matched flower keep moving.
  frame++;
  const out = new Map();
  const gt = ease((t - T_GLOW) / 3.6);
  // The original blue radial flower halo is intentionally removed.

  const tbn = t - T_BURN;
  const pin = clamp(t / T_ENV_IN);
  for (const [r, c, ch, col, tb, hs] of SHDC) {
    if (tbn - tb >= 0) continue;
    const vis = pin * 1.3 - hs * 0.5;
    if (vis > 0) out.set(keyOf(r, c), [ch, sc(col, Math.min(1, vis * 1.6))]);
  }
  const front = [], src = new Map();
  for (const [r, c, ch, color, tb, hs, hs2, x, y] of ENVC) {
    const tau = tbn - tb;
    if (tau >= 1.35) continue;
    if (tau < 0) {
      const vis = pin * 1.3 - hs * 0.5;
      if (vis <= 0) continue;
      const k = Math.min(1, vis * 1.6);
      let col = color;
      if (tbn > 0 && tau > -0.5) {
        const w = (tau + 0.5) * 2.0;
        col = mix(col, [0.30, 0.10, 0.03], w * 0.75);
        if (w > 0.6) col = mix(col, [1.0, 0.38, 0.05], (w - 0.6) * 1.3);
      }
      out.set(keyOf(r, c), [ch, [col[0] * k, col[1] * k, col[2] * k]]);
      continue;
    }
    if (tau < 0.50) src.set(keyOf(r, c), 0.72 + 0.28 * rng.random());
    else if (tau < 0.95) src.set(keyOf(r, c), (0.45 + 0.15 * rng.random()) * (1 - (tau - 0.50) / 0.45));
    if (tau < 0.38) {
      const q = tau / 0.38;
      const T = clamp(0.98 - 0.62 * q + 0.14 * nz(t * 9 + hs * 20));
      const ch2 = (q < 0.6 ? '@#&%' : '#%=+')[Math.trunc(hs2 * 4)];
      out.set(keyOf(r, c), [ch2, LUT[Math.trunc(T * 63)]]);
      front.push([x, y]);
    } else {
      const a = 1 - (tau - 0.38) / 0.97;
      if (hs2 > a ** 0.7) continue;
      if (pyMod(hs * 37.0 + t * 1.6, 1.0) > 0.84 - 0.08 * a) {
        out.set(keyOf(r, c), ['*', LUT[Math.trunc(clamp(0.28 + 0.5 * a) * 63)]]);
      } else {
        const kk = 0.45 + 0.9 * a;
        out.set(keyOf(r, c), ['%#='[Math.trunc(hs * 3) % 3], [0.13 * kk, 0.07 * kk, 0.05 * kk]]);
      }
    }
  }
  if (T_CUR1 - 0.3 <= t && t < T_BURN + 0.02) {
    let mf;
    if (t < T_CLICK) {
      const k = 0.28 * ease((t - (T_CUR1 - 0.3)) / 0.3) * (0.8 + 0.2 * Math.sin(t * 9));
      mf = col => mix(col, [1.0, 0.85, 1.0], k);
    } else if (t < T_CLICK + 0.20) mf = col => sc(col, 0.62);
    else {
      const k = 0.7 * (1 - clamp((t - T_CLICK - 0.2) / 0.15));
      mf = col => mix(col, [1.0, 0.9, 0.8], k);
    }
    for (const [r, c] of SEALC) {
      const k = keyOf(r, c), v = out.get(k);
      if (v) out.set(k, [v[0], mf(v[1])]);
    }
  }
  const bk = bedK(t);
  if (bk > 0.01) {
    for (const [r, c, shp, hs, top] of BED) {
      const fl = 0.5 + 0.5 * Math.sin(t * 6 + hs * 40);
      const T = clamp(bk * shp * (0.25 + 0.45 * fl + 0.2 * hs));
      if (T > 0.08) out.set(keyOf(r, c), ['=%#@'[Math.trunc(hs * 4)], LUT[Math.trunc(T * 63)]]);
      if (top) src.set(keyOf(r, c), bk * shp * (0.50 + 0.38 * rng.random()));
    }
    for (const [r, c, shp, hs, top] of BED) {
      if (top && rng.random() < 0.5 * dt * 10 * bk * shp) front.push([(c + 0.5) * CW, (r + 0.5) * CH]);
    }
  }
  const fire = fireStep(src, t);
  for (const [k, v] of fire) out.set(k, v);
  const rim = 0;
  const activeFlowerVariant = currentLetterPage === 1 ? 2 : (currentLetterPage === 2 ? 3 : 0);
  const alternateFlowerActive = activeFlowerVariant > 0 && t >= T_FIRE_END + 0.18;
  for (const [tk, r, c, ch0, color0, x, y, ed, hs] of ROSEC) {
    if (alternateFlowerActive || t < tk) continue;
    let ch = ch0, col = color0;
    const heat = 1.0 - (t - tk);
    if (heat > 0) {
      const hh = heat ** 1.4;
      col = mix(col, LUT[Math.trunc(clamp(0.35 + 0.65 * hh) * 63)], clamp(hh * 1.15));
      if (hh > 0.5) ch = '@';
    } else if (ed && rim > 0.01) {
      col = mix(col, [0.72, 0.88, 1.0], rim);
      if (hs > 0.9 && Math.sin(t * 3 + hs * 40) > 0.85) { ch = '*'; col = [0.88, 0.96, 1.0]; }
    }
    out.set(keyOf(r, c), [ch, col]);
  }
  for (const f of RP) {
    if (alternateFlowerActive) continue;
    const ts = f[0], tk = f[1];
    if (t < ts || t >= tk) continue;
    const s = (t - ts) / (tk - ts);
    for (const [lag, ch, dim] of [[0.0, '*', 1.0], [0.06, '+', 0.8], [0.12, '.', 0.6]]) {
      const ss = s - lag;
      if (ss < 0) break;
      const [x, y] = fpos(f, ss);
      const r = Math.floor(y / CH), c = Math.floor(x / CW);
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
        const T = clamp((0.45 + 0.55 * s) * dim);
        out.set(keyOf(r, c), [ch, LUT[Math.trunc(T * 63)]]);
      }
    }
  }
  if (t >= T_BURN && !st.burst) {
    st.burst = true;
    for (let i = 0; i < 150; i++) {
      const a = rng.uniform(-170, -10) * D2R, sp = rng.uniform(100, 560) * S;
      sparks.push([IGX, IGY, Math.cos(a) * sp, Math.sin(a) * sp, 0, rng.uniform(0.6, 1.6), -rng.uniform(20, 120) * S]);
    }
  }
  if (front.length && t < T_FIRE_END) {
    const n = Math.trunc(380 * dt * Math.min(1, front.length / 50.0) + rng.random());
    for (let i = 0; i < n; i++) {
      const [x, y] = front[rng.randrange(front.length)];
      const a = rng.uniform(-125, -55) * D2R, sp = rng.uniform(60, 360) * S;
      sparks.push([x, y, Math.cos(a) * sp, Math.sin(a) * sp, 0, rng.uniform(0.7, 1.9), -rng.uniform(25, 140) * S]);
    }
    if (rng.random() < 22 * dt) {
      const [x, y] = front[rng.randrange(front.length)];
      smoke.push([x, y - 0.05 * H, rng.uniform(-6, 6) * S, -rng.uniform(25, 55) * S, 0, rng.uniform(1.8, 3.2), rng.uniform(0, 6.28), SMOKE_C]);
    }
  }
  if (currentLetterPage === 0 && t > T_R0 + T_FORM && gt > 0.2) {
    const n = Math.trunc(6 * dt + rng.random());
    for (let i = 0; i < n; i++) {
      sparks.push([RX + rng.uniform(-0.9, 0.9) * RR, RY + rng.uniform(-0.6, 0.9) * RR,
        rng.uniform(-12, 12) * S, -rng.uniform(25, 70) * S, 0, rng.uniform(1.2, 2.4), -8 * S]);
    }
  }
  if (sparks.length > 1600) sparks.splice(0, sparks.length - 1600);
  let alive = [];
  for (const p of sparks) {
    p[4] += dt;
    if (p[4] >= p[5]) continue;
    p[2] = p[2] * (1 - 1.3 * dt) + 55 * S * Math.sin(p[4] * 7 + p[5] * 20) * dt;
    p[3] += p[6] * dt;
    p[0] += p[2] * dt; p[1] += p[3] * dt;
    const k = 1 - p[4] / p[5], r = Math.floor(p[1] / CH), c = Math.floor(p[0] / CW);
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
      out.set(keyOf(r, c), [k > 0.55 ? '*' : (k > 0.30 ? '+' : '.'), LUT[Math.trunc(clamp(0.15 + 0.85 * k) * 63)]]);
    }
    alive.push(p);
  }
  sparks = alive;
  alive = [];
  for (const p of smoke) {
    p[4] += dt;
    if (p[4] >= p[5]) continue;
    const k = p[4] / p[5];
    p[0] += (p[2] + 14 * S * Math.sin(p[4] * 2.2 + p[6])) * dt;
    p[1] += p[3] * dt;
    const al = Math.sin(Math.PI * k) * 0.5;
    const r = Math.floor(p[1] / CH), c = Math.floor(p[0] / CW);
    if (al > 0.10 && r >= 0 && r < ROWS && c >= 0 && c < COLS) {
      const key = keyOf(r, c), under = out.get(key), ucol = under ? under[1] : BG;
      out.set(key, ['.:;+'[Math.min(3, Math.trunc(al * 7))], mix(ucol, p[7], al)]);
    }
    alive.push(p);
  }
  smoke = alive;
  drawClick(t, dt, out);
  drawCursor(t, out);
  drawFireworks(out);

  drawGalaxyBackground(t);
  drawFallingBackgroundPixels(t);
  // The legacy rectangular Canvas parchment is intentionally never drawn.
  // After the envelope burn, the scrapbook overlay is the only letter page.
  ctx.font = BASE_CANVAS_FONT;
  for (const [key, val] of out) {
    const r = Math.floor(key / COLS), c = key % COLS;
    ctx.font = val[2] === 'head' ? INTRO_HEAD_FONT : (val[2] === 'body' ? INTRO_BODY_FONT : BASE_CANVAS_FONT);
    ctx.fillStyle = hexc(val[1]);
    ctx.fillText(val[0], (c + 0.5) * CW, (r + 0.5) * CH);
  }
  ctx.font = BASE_CANVAS_FONT;
  if (alternateFlowerActive) drawAlternateFlower(activeFlowerVariant, t);
  const pageReady = t >= T_FIRE_END + 0.18;
  if (pageReady) revealScrapbook();
  updatePageNav(false);
  items = out;
}

// ---------------------------------------------------------------------------
// Birthday opening scene. It uses the exact same character-cell canvas,
// deterministic seeded randomness and 40-level colour quantizer as the letter.
// The letter remains in its original pixel-cell rendering style, with a smaller
// right-side rose; the scrapbook pages replace only the parchment after the burn.
// ---------------------------------------------------------------------------
const showBtn = document.getElementById('showBtn');

// The HTML/CSS already define the gift-box opening animation, but the source
// project was missing the event that starts it. Support both mouse/touch and
// keyboard activation; hide the gate only after its lid/fade animation ends.
const giftGate = document.getElementById('giftGate');
if (giftGate) {
  let giftGateOpening = false;
  let giftGateHidden = false;
  const hideGiftGate = () => {
    if (giftGateHidden) return;
    giftGateHidden = true;
    giftGate.hidden = true;
    giftGate.setAttribute('aria-hidden', 'true');
    giftGate.removeAttribute('aria-busy');

    // Start the birthday intro only after the gift overlay has finished opening.
    // Previously its clock started at page load and was mostly consumed behind the gate.
    introStartTime = performance.now();
    appMode = 'intro';
    transitionStart = 0;
    updateShowButton(false);
    showMusicPlayer();
    startMusicAfterGiftOpen();
  };
  const openGiftGate = event => {
    // This is an opening gesture, not a firework click on the canvas below.
    if (event) event.stopPropagation();
    if (giftGateOpening || giftGateHidden) return;
    giftGateOpening = true;
    // Prime audio inside the user's tap. It stays muted until the gift has
    // completely opened, so audible music never starts behind the closed gift.
    prepareMusicForGiftOpening();
    giftGate.classList.add('is-opening');
    giftGate.setAttribute('aria-busy', 'true');
    // animationend is the normal path; this timeout is a robust fallback for
    // reduced-motion settings or browsers that suppress animation events.
    window.setTimeout(hideGiftGate, 2500);
  };
  giftGate.addEventListener('pointerdown', openGiftGate, { passive: true });
  giftGate.addEventListener('click', openGiftGate);
  giftGate.addEventListener('animationend', event => {
    if (event.target === giftGate && event.animationName === 'giftGateFade') hideGiftGate();
  });
}

const introRng = new PythonRandom(190721);
const INTRO_COLORS = {
  pink: [1.00, 0.48, 0.70],
  pinkLight: [1.00, 0.76, 0.87],
  rose: [0.82, 0.30, 0.52],
  cream: [0.98, 0.88, 0.88],
  lilac: [0.68, 0.48, 0.86],
  dim: [0.42, 0.27, 0.43],
  blue: [0.42, 0.58, 0.92]
};
const introButton = {
  cols: 30,
  rows: 4,
  get leftCol() { return Math.floor((COLS - this.cols) / 2); },
  get topRow() { return Math.floor(ROWS * 0.755); },
  get x() { return this.leftCol * CW; },
  get y() { return this.topRow * CH; },
  get w() { return this.cols * CW; },
  get h() { return this.rows * CH; }
};
// Keep the intro renderer locked behind the gift gate. The galaxy can animate
// while the gift is closed, but no birthday messages/timeline are allowed to run.
let appMode = giftGate && !giftGate.hidden ? 'locked' : 'intro';
let introStartTime = appMode === 'intro' ? performance.now() : 0;
let transitionStart = 0;
let introHover = false;
let introButtonShown = false;
let openCenter = [W / 2, H * 0.77];

function hash01(n) {
  let x = (Math.trunc(n) + 0x9e3779b9) | 0;
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad);
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
  x ^= x >>> 15;
  return (x >>> 0) / 4294967296;
}
function introWrap(text, maxCols) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? line + ' ' + word : word;
    if (next.length > maxCols && line) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}
function introLineDefs(text, font, color, maxCols) {
  return introWrap(text, maxCols).map(value => ({ text: value, font, color }));
}
function introCell(out, r, c, ch, color, font = 'body') {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS || ch === ' ') return;
  out.set(keyOf(r, c), [ch, color, font]);
}
function drawIntroLines(out, lines, progress, centerRow, options = {}) {
  const lineGap = options.lineGap || 2;
  const visible = Math.ceil(clamp(progress) * lines.reduce((n, line) => n + line.text.length, 0));
  const startRow = Math.round(centerRow - ((lines.length - 1) * lineGap) / 2);
  const alpha = options.alpha === undefined ? 1 : clamp(options.alpha);
  const dissolve = clamp(options.dissolve || 0);
  let index = 0;
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    const fontKind = line.font === 'head' ? 'head' : 'body';
    ctx.font = fontKind === 'head' ? INTRO_HEAD_FONT : INTRO_BODY_FONT;
    const maxGlyphWidth = Array.from(line.text).reduce((m, ch) => Math.max(m, ctx.measureText(ch).width), 0);
    const preferredStep = Math.max(1.16, (maxGlyphWidth / CW) * 1.12);
    const availableColumns = Math.max(1, COLS - 8);
    const spacing = line.text.length > 1
      ? Math.min(preferredStep, (availableColumns - 1) / (line.text.length - 1))
      : 1;
    const lineSpan = line.text.length > 1 ? (line.text.length - 1) * spacing + 1 : 1;
    const startCol = (COLS - lineSpan) / 2;
    const row = startRow + li * lineGap;
    for (let j = 0; j < line.text.length; j++, index++) {
      if (index >= visible) continue;
      const rank = hash01(index * 173 + li * 811 + 37);
      const c = Math.round(startCol + j * spacing);
      if (rank < dissolve) {
        if (rank > dissolve - 0.12 && line.text[j] !== ' ') {
          introCell(out, row + (rank > 0.5 ? -1 : 1), c, rank > 0.5 ? '+' : '.', sc(line.color, 0.58 * alpha), fontKind);
        }
        continue;
      }
      if (line.text[j] === ' ') continue;
      const color = alpha < 0.999 ? mix(BG, line.color, alpha) : line.color;
      introCell(out, row, c, line.text[j], color, fontKind);
    }
  }
  ctx.font = BASE_CANVAS_FONT;
}
// Full-viewport, pixel-rendered galaxy shared by the intro and letter scenes.
// The static nebula is rasterized once on resize; stars and luminous trails
// animate on a separate pass so the original foreground animation is untouched.
const galaxyRng = new PythonRandom(19071928);
let galaxyWidth = 1, galaxyHeight = 1, galaxyDpr = 1;
let galaxyStaticCanvas = document.createElement('canvas');
let galaxyStars = [];
let galaxyStreams = [];
let galaxyShooters = [];
const GALAXY_STAR_COLORS = [
  [0.80, 0.87, 1.00], [0.91, 0.94, 1.00], [0.72, 0.80, 0.96],
  [0.98, 0.98, 1.00], [0.75, 0.84, 0.91], [0.91, 0.90, 0.88]
];

function resizeGalaxyBackground() {
  galaxyWidth = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
  galaxyHeight = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
  galaxyDpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

  galaxyCanvas.width = Math.round(galaxyWidth * galaxyDpr);
  galaxyCanvas.height = Math.round(galaxyHeight * galaxyDpr);
  galaxyCtx.setTransform(galaxyDpr, 0, 0, galaxyDpr, 0, 0);
  galaxyCtx.imageSmoothingEnabled = false;

  galaxyStaticCanvas = document.createElement('canvas');
  galaxyStaticCanvas.width = galaxyCanvas.width;
  galaxyStaticCanvas.height = galaxyCanvas.height;
  const field = galaxyStaticCanvas.getContext('2d', { alpha: false });
  field.setTransform(galaxyDpr, 0, 0, galaxyDpr, 0, 0);
  field.imageSmoothingEnabled = false;
  field.fillStyle = '#02040a';
  field.fillRect(0, 0, galaxyWidth, galaxyHeight);

  // A quiet edge vignette gives the bright central dust lanes more depth.
  const vignette = field.createRadialGradient(
    galaxyWidth * 0.50, galaxyHeight * 0.48, galaxyHeight * 0.06,
    galaxyWidth * 0.50, galaxyHeight * 0.48, Math.max(galaxyWidth, galaxyHeight) * 0.76
  );
  vignette.addColorStop(0, 'rgba(16,22,34,0.16)');
  vignette.addColorStop(0.56, 'rgba(4,8,17,0.05)');
  vignette.addColorStop(1, 'rgba(0,0,3,0.72)');
  field.fillStyle = vignette;
  field.fillRect(0, 0, galaxyWidth, galaxyHeight);

  // Milky-way-like cloud band, made from 2–4 px blocks and fine pixel dust.
  // It crosses the entire display, rising gently from left to right like the
  // supplied reference photograph, without using or stretching that photograph.
  const cell = 3;
  for (let y = 0; y < galaxyHeight; y += cell) {
    const ny = (y + cell * 0.5) / galaxyHeight;
    for (let x = 0; x < galaxyWidth; x += cell) {
      const nx = (x + cell * 0.5) / galaxyWidth;
      const spine = 0.64 - 0.29 * nx + 0.027 * Math.sin(nx * 8.1 + 0.3);
      const bandWidth = 0.105 + 0.025 * Math.sin(nx * 5.7 + 0.7);
      const dist = (ny - spine) / bandWidth;
      const n1 = 0.5 + 0.5 * vn(nx * 20.0 + 13.2, ny * 16.0 + 4.7);
      const n2 = 0.5 + 0.5 * vn(nx * 39.0 + 2.1, ny * 32.0 + 18.4);
      const filament = Math.pow(Math.max(0, n1 * 0.72 + n2 * 0.28 - 0.27), 1.35);
      const core = Math.exp(-dist * dist * 1.22);
      const pocketA = 0.70 * Math.exp(-((((nx - 0.20) / 0.17) ** 2) + (((ny - 0.70) / 0.17) ** 2)) * 1.05);
      const pocketB = 0.78 * Math.exp(-((((nx - 0.54) / 0.20) ** 2) + (((ny - 0.50) / 0.15) ** 2)) * 1.10);
      const pocketC = 0.66 * Math.exp(-((((nx - 0.83) / 0.17) ** 2) + (((ny - 0.34) / 0.17) ** 2)) * 1.12);
      const pockets = pocketA + pocketB + pocketC;
      const density = clamp(core * (0.24 + filament * 1.08) + pockets * 0.42 * (0.30 + n2));
      if (density < 0.075 || galaxyRng.random() > 0.42 + density * 0.58) continue;

      const brightness = Math.pow(density, 0.90) * (0.26 + 0.78 * n2);
      const gray = Math.round(18 + brightness * 210);
      const blue = Math.min(255, gray + Math.round(4 + brightness * 13));
      const alpha = 0.34 + density * 0.66;
      field.fillStyle = `rgba(${gray},${Math.min(255, gray + 3)},${blue},${alpha})`;
      const pw = cell * (0.58 + galaxyRng.random() * 0.78);
      const ph = cell * (0.55 + galaxyRng.random() * 0.82);
      field.fillRect(Math.round(x), Math.round(y), pw, ph);
    }
  }

  // Broken, shadowy dust lanes cut through the brighter cloud to add structure.
  for (let i = 0; i < 1450; i++) {
    const nx = galaxyRng.random();
    const spine = 0.64 - 0.29 * nx + 0.027 * Math.sin(nx * 8.1 + 0.3);
    const offset = (galaxyRng.random() - 0.5) * 0.105;
    const ny = spine + offset;
    if (ny < 0 || ny > 1) continue;
    const x = nx * galaxyWidth, y = ny * galaxyHeight;
    const size = galaxyRng.uniform(2, 8);
    field.fillStyle = `rgba(0,2,7,${galaxyRng.uniform(0.035, 0.16)})`;
    field.fillRect(Math.round(x), Math.round(y), size, size * galaxyRng.uniform(0.6, 1.8));
  }

  // Fine stars are intentionally abundant and tiny; only a small fraction
  // become larger circular cores or four-point pixel sparkles.
  const starCount = Math.max(1600, Math.min(3400, Math.floor(galaxyWidth * galaxyHeight / 480)));
  galaxyStars = Array.from({ length: starCount }, () => {
    const roll = galaxyRng.random();
    return {
      x: galaxyRng.random() * galaxyWidth,
      y: galaxyRng.random() * galaxyHeight,
      size: roll < 0.70 ? galaxyRng.uniform(0.65, 1.35) : (roll < 0.94 ? galaxyRng.uniform(1.35, 2.15) : galaxyRng.uniform(2.1, 3.2)),
      brightness: galaxyRng.uniform(0.24, 0.92),
      phase: galaxyRng.uniform(0, Math.PI * 2),
      speed: galaxyRng.uniform(0.65, 2.2),
      sparkle: roll > 0.988,
      circle: roll > 0.93 && roll <= 0.988,
      color: GALAXY_STAR_COLORS[galaxyRng.randrange(GALAXY_STAR_COLORS.length)]
    };
  });

  // Long, subtle pixel trails sit inside the main nebula. A bright mote slowly
  // travels along each trail, making the galaxy feel alive rather than busy.
  galaxyStreams = [
    { a: [-0.04, 0.70], c: [0.43, 0.37], b: [1.04, 0.39], phase: 0.06, speed: 0.035, tint: [0.72, 0.82, 1.00] },
    { a: [-0.06, 0.80], c: [0.48, 0.58], b: [1.05, 0.53], phase: 0.43, speed: 0.026, tint: [0.88, 0.91, 1.00] },
    { a: [0.02, 0.48], c: [0.48, 0.28], b: [0.98, 0.25], phase: 0.76, speed: 0.022, tint: [0.73, 0.82, 0.96] }
  ];
  galaxyShooters = Array.from({ length: 4 }, () => ({
    phase: galaxyRng.uniform(0, 15),
    period: galaxyRng.uniform(10, 18),
    x: galaxyRng.uniform(0.08, 0.72),
    y: galaxyRng.uniform(0.04, 0.46),
    dx: galaxyRng.uniform(0.18, 0.36),
    dy: galaxyRng.uniform(0.12, 0.25)
  }));
}

function galaxyBezier(stream, u) {
  const q = 1 - u;
  return {
    x: (q * q * stream.a[0] + 2 * q * u * stream.c[0] + u * u * stream.b[0]) * galaxyWidth,
    y: (q * q * stream.a[1] + 2 * q * u * stream.c[1] + u * u * stream.b[1]) * galaxyHeight
  };
}

function drawGalaxySparkle(x, y, strength, size = 1) {
  const glowRadius = 7 + size * 5;
  const glow = galaxyCtx.createRadialGradient(x, y, 0, x, y, glowRadius);
  glow.addColorStop(0, `rgba(255,255,255,${0.48 * strength})`);
  glow.addColorStop(0.22, `rgba(210,225,255,${0.22 * strength})`);
  glow.addColorStop(1, 'rgba(190,210,255,0)');
  galaxyCtx.fillStyle = glow;
  galaxyCtx.beginPath();
  galaxyCtx.arc(x, y, glowRadius, 0, Math.PI * 2);
  galaxyCtx.fill();

  // Stepped horizontal and vertical rays keep the highlight pixel-art sharp.
  const unit = Math.max(1, Math.round(size));
  galaxyCtx.fillStyle = `rgba(248,250,255,${0.78 * strength})`;
  galaxyCtx.fillRect(Math.round(x - unit * 0.6), Math.round(y - unit * 0.6), unit * 1.2, unit * 1.2);
  for (let k = 1; k <= 4; k++) {
    const alpha = strength * (1 - k / 5) * 0.72;
    const len = Math.max(1, Math.round(unit * (1.2 + k * 0.95)));
    const thick = k < 2 ? unit : Math.max(1, Math.round(unit * 0.55));
    galaxyCtx.fillStyle = `rgba(224,235,255,${alpha})`;
    galaxyCtx.fillRect(Math.round(x - thick / 2), Math.round(y - len - unit), thick, len);
    galaxyCtx.fillRect(Math.round(x - thick / 2), Math.round(y + unit), thick, len);
    galaxyCtx.fillRect(Math.round(x - len - unit), Math.round(y - thick / 2), len, thick);
    galaxyCtx.fillRect(Math.round(x + unit), Math.round(y - thick / 2), len, thick);
  }
}

function drawPixelShootingStar(shooter, t) {
  const phase = pyMod(t + shooter.phase, shooter.period);
  const duration = 1.05;
  if (phase > duration) return;
  const progress = phase / duration;
  const headX = (shooter.x + shooter.dx * progress) * galaxyWidth;
  const headY = (shooter.y + shooter.dy * progress) * galaxyHeight;
  const tailLength = 92 * (0.35 + progress * 0.65);
  const dx = shooter.dx * galaxyWidth, dy = shooter.dy * galaxyHeight;
  const mag = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / mag, uy = dy / mag;
  for (let i = 0; i < 34; i++) {
    const k = i / 34;
    const x = headX - ux * tailLength * k;
    const y = headY - uy * tailLength * k;
    const alpha = (1 - k) ** 2 * (1 - progress * 0.42);
    const block = i < 5 ? 2.2 : 1.5;
    galaxyCtx.fillStyle = `rgba(218,231,255,${alpha * 0.62})`;
    galaxyCtx.fillRect(Math.round(x / 2) * 2, Math.round(y / 2) * 2, block, block);
  }
  const fade = Math.sin(Math.PI * progress) * 0.92;
  drawGalaxySparkle(headX, headY, fade, 1.3);
}

function drawGalaxyBackground(t = 0) {
  galaxyCtx.setTransform(galaxyDpr, 0, 0, galaxyDpr, 0, 0);
  galaxyCtx.clearRect(0, 0, galaxyWidth, galaxyHeight);
  galaxyCtx.drawImage(galaxyStaticCanvas, 0, 0, galaxyWidth, galaxyHeight);

  for (const star of galaxyStars) {
    const wave = 0.5 + 0.5 * Math.sin(t * star.speed + star.phase);
    const flash = wave > 0.94 ? 1 : 0;
    const strength = star.brightness * (0.38 + 0.62 * wave + flash * 0.18);
    const x = Math.round(star.x * 1.5) / 1.5;
    const y = Math.round(star.y * 1.5) / 1.5;
    if (star.sparkle && wave > 0.60) {
      drawGalaxySparkle(x, y, strength, star.size * 0.72);
    } else if (star.circle) {
      galaxyCtx.fillStyle = `rgba(238,244,255,${0.18 + strength * 0.68})`;
      galaxyCtx.beginPath();
      galaxyCtx.arc(x, y, star.size * (0.72 + wave * 0.28), 0, Math.PI * 2);
      galaxyCtx.fill();
      if (strength > 0.68) {
        galaxyCtx.fillStyle = `rgba(255,255,255,${strength * 0.78})`;
        galaxyCtx.fillRect(Math.round(x), Math.round(y), 1.5, 1.5);
      }
    } else {
      const pale = star.color;
      const r = Math.round(185 + pale[0] * 70);
      const g = Math.round(190 + pale[1] * 65);
      const b = Math.round(205 + pale[2] * 50);
      galaxyCtx.fillStyle = `rgba(${r},${g},${b},${0.16 + strength * 0.78})`;
      const size = Math.max(1, Math.round(star.size * (0.72 + wave * 0.48)));
      galaxyCtx.fillRect(Math.round(x), Math.round(y), size, size);
    }
  }

  // Faint pixel filaments with bright travelling points of light.
  for (const stream of galaxyStreams) {
    for (let i = 0; i <= 88; i++) {
      const u = i / 88;
      const p = galaxyBezier(stream, u);
      const shimmer = 0.5 + 0.5 * Math.sin(t * 1.35 + u * 18 + stream.phase * 7);
      const alpha = 0.035 + shimmer * 0.055;
      galaxyCtx.fillStyle = `rgba(194,214,255,${alpha})`;
      galaxyCtx.fillRect(Math.round(p.x / 3) * 3, Math.round(p.y / 3) * 3, 2.4, 2.4);
    }
    const progress = pyMod(t * stream.speed + stream.phase, 1);
    for (let i = 0; i < 32; i++) {
      const u = progress - i * 0.006;
      if (u < 0 || u > 1) continue;
      const p = galaxyBezier(stream, u);
      const alpha = (1 - i / 32) ** 1.7 * 0.68;
      const size = i < 3 ? 3 : (i < 10 ? 2 : 1.5);
      galaxyCtx.fillStyle = `rgba(228,238,255,${alpha})`;
      galaxyCtx.fillRect(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, size, size);
    }
    const head = galaxyBezier(stream, progress);
    const glint = 0.42 + 0.28 * (0.5 + 0.5 * Math.sin(t * 2 + stream.phase * 8));
    if (progress > 0.03 && progress < 0.97) drawGalaxySparkle(head.x, head.y, glint, 0.85);
  }

  for (const shooter of galaxyShooters) drawPixelShootingStar(shooter, t);

  if (appMode === 'letter') {
    const artRect = canvas.getBoundingClientRect();
    if (artRect.width > 0 && artRect.height > 0) {
      // The rose, sunflower and lily share this location in the right-hand
      // portion of the artwork. Shade only the galaxy behind them, not the
      // pixel flowers themselves, to improve their silhouette and detail.
      const flowerX = artRect.left + artRect.width * 0.815;
      const flowerY = artRect.top + artRect.height * 0.54;
      const radius = artRect.height * 0.47;
      const flowerShade = galaxyCtx.createRadialGradient(
        flowerX, flowerY, radius * 0.05,
        flowerX, flowerY, radius
      );
      flowerShade.addColorStop(0, 'rgba(0, 1, 8, 0.88)');
      flowerShade.addColorStop(0.42, 'rgba(0, 2, 10, 0.70)');
      flowerShade.addColorStop(0.76, 'rgba(0, 2, 10, 0.34)');
      flowerShade.addColorStop(1, 'rgba(0, 2, 10, 0)');
      galaxyCtx.fillStyle = flowerShade;
      galaxyCtx.fillRect(flowerX - radius, flowerY - radius, radius * 2, radius * 2);
    }
  }

}

// A few tiny pixel motes drift around the outside edges of the scrapbook paper.
const fallingPixelRng = new PythonRandom(19071931);
const FALLING_BACKGROUND_PIXELS = Array.from({ length: 54 }, () => ({
  x: fallingPixelRng.random(),
  y: fallingPixelRng.random(),
  speed: fallingPixelRng.uniform(0.012, 0.035),
  phase: fallingPixelRng.uniform(0, Math.PI * 2),
  drift: fallingPixelRng.uniform(0.0015, 0.006),
  size: fallingPixelRng.random() < 0.82 ? 1 : 2,
  brightness: fallingPixelRng.uniform(0.10, 0.28),
  color: [[0.98,0.96,0.91],[0.82,0.88,1.00],[0.92,0.93,0.98]][fallingPixelRng.randrange(3)]
}));
function drawFallingBackgroundPixels(t) {
  for (const mote of FALLING_BACKGROUND_PIXELS) {
    const y = ((mote.y * galaxyHeight + t * mote.speed * galaxyHeight) % (galaxyHeight + 2)) - 1;
    const x = mote.x * galaxyWidth + Math.sin(t * 0.36 + mote.phase) * mote.drift * galaxyWidth;
    // Keep the parchment itself clean while allowing the surrounding sky to move.
    if (scrapbookVisible && x > galaxyWidth * 0.075 && x < galaxyWidth * 0.655 && y > galaxyHeight * 0.07 && y < galaxyHeight * 0.93) continue;
    const twinkle = 0.78 + 0.22 * Math.sin(t * 1.3 + mote.phase);
    galaxyCtx.fillStyle = `rgba(218,228,255,${mote.brightness * twinkle})`;
    const px = mote.size === 1 ? 1 : 2;
    galaxyCtx.fillRect(Math.round(x / px) * px, Math.round(y / px) * px, px, px);
  }
}

resizeGalaxyBackground();

function drawIntroButton(out, t, progress) {
  if (progress <= 0) return;
  const alpha = ease(progress);
  const x = introButton.x, y = introButton.y, w = introButton.w, h = introButton.h;
  const hover = introHover ? 1 : 0;
  const shadow = mix([0.12, 0.018, 0.065], [0.34, 0.045, 0.15], alpha);
  const edge = mix([0.48, 0.13, 0.27], [0.98, 0.48, 0.68], alpha);
  const inside = mix([0.08, 0.012, 0.04], [0.22, 0.025, 0.095], alpha);
  // Pixel-aligned rectangles: every edge lands on the same character grid.
  ctx.fillStyle = hexc(shadow);
  ctx.fillRect(x + CW, y + CH, w, h);
  if (hover) {
    ctx.fillStyle = hexc([0.35 * alpha, 0.055 * alpha, 0.16 * alpha]);
    ctx.fillRect(x - CW, y - CH, w + 2 * CW, h + 2 * CH);
  }
  ctx.fillStyle = hexc(edge);
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = hexc(inside);
  ctx.fillRect(x + CW, y + CH, w - 2 * CW, h - 2 * CH);
  ctx.fillStyle = hexc(mix(edge, INTRO_COLORS.pinkLight, 0.35));
  ctx.fillRect(x + CW, y + CH, w - 2 * CW, Math.max(1, CH * 0.28));

  const label = 'Okay, Show Me!';
  const labelSpacing = 1.28;
  const labelSpan = (label.length - 1) * labelSpacing + 1;
  const labelStartCol = introButton.leftCol + (introButton.cols - labelSpan) / 2;
  const labelStartColRounded = Math.round(labelStartCol);
  const row = introButton.topRow + Math.floor(introButton.rows / 2);
  for (let i = 0; i < label.length; i++) {
    const color = mix(INTRO_COLORS.cream, INTRO_COLORS.pinkLight, 0.25 + hover * 0.35);
    introCell(out, row, Math.round(labelStartCol + i * labelSpacing), label[i], sc(color, alpha), 'body');
  }
  if (hover) {
    for (const [r, c, ch] of [[row - 1, labelStartColRounded - 2, '*'], [row + 1, labelStartColRounded + Math.round(labelSpan) + 2, '+'], [row - 2, labelStartColRounded + 5, '.']]) {
      introCell(out, r, c, ch, sc(INTRO_COLORS.pinkLight, 0.55 + 0.35 * Math.sin(t * 8)), 'head');
    }
  }
  if (progress > 0.9 && Math.sin(t * 4.5) > 0.75) {
    introCell(out, introButton.topRow - 1, introButton.leftCol + 1, '*', INTRO_COLORS.pinkLight, 'head');
    introCell(out, introButton.topRow + 3, introButton.leftCol + introButton.cols - 2, '+', INTRO_COLORS.lilac, 'head');
  }
}
function drawOpenTransition(out, progress) {
  const p = clamp(progress);
  const radius = (0.025 + 0.48 * p) * H;
  const thickness = (0.65 + 2.2 * (1 - p)) * CW;
  for (const [key, value] of out) {
    if (hash01(key * 31 + 701) < clamp((p - 0.10) / 0.90)) out.delete(key);
  }
  if (p < 0.92) {
    for (const [r, c, x, y] of ringCells(openCenter[0], openCenter[1], radius + thickness)) {
      const d = Math.abs(hypot(x - openCenter[0], y - openCenter[1]) - radius);
      if (d < thickness) {
        const strength = (1 - d / thickness) * (1 - p * 0.45);
        introCell(out, r, c, strength > 0.55 ? '*' : '+', sc(INTRO_COLORS.pinkLight, strength), 'head');
      }
    }
  }
}
function paintIntro(out, buttonProgress, t) {
  ctx.clearRect(0, 0, W, H);
  drawGalaxyBackground(t);
  drawFallingBackgroundPixels(t);
  if (buttonProgress > 0) drawIntroButton(out, t, buttonProgress);
  for (const [key, val] of out) {
    const r = Math.floor(key / COLS), c = key % COLS;
    ctx.font = val[2] === 'head' ? INTRO_HEAD_FONT : INTRO_BODY_FONT;
    ctx.fillStyle = hexc(val[1]);
    ctx.fillText(val[0], (c + 0.5) * CW, (r + 0.5) * CH);
  }
  ctx.font = BASE_CANVAS_FONT;
}
function updateShowButton(show) {
  if (!show) {
    showBtn.style.display = 'none';
    introButtonShown = false;
    return;
  }
  const rect = canvas.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  showBtn.style.left = `${rect.left - stageRect.left + introButton.x / W * rect.width}px`;
  showBtn.style.top = `${rect.top - stageRect.top + introButton.y / H * rect.height}px`;
  showBtn.style.width = `${introButton.w / W * rect.width}px`;
  showBtn.style.height = `${introButton.h / H * rect.height}px`;
  showBtn.style.display = 'block';
  introButtonShown = true;
}
function renderIntro(t, transitionProgress = 0) {
  const out = new Map();
  const maxCols = Math.max(20, Math.min(43, COLS - 8));
  const head = INTRO_HEAD_FONT, body = INTRO_BODY_FONT;

  // Birthday reveal: it forms, rests briefly, then fades in place.
  const birthdayStart = 0.42;
  const birthdayRevealEnd = 2.38;
  const birthdayFadeStart = 3.04;
  const birthdayFadeEnd = 3.58;
  if (t >= birthdayStart && t < birthdayFadeEnd) {
    const reveal = ease((t - birthdayStart) / (birthdayRevealEnd - birthdayStart));
    const fade = t <= birthdayFadeStart ? 1 : 1 - ease((t - birthdayFadeStart) / (birthdayFadeEnd - birthdayFadeStart));
    const birthday = [
      { text: 'First of all,', font: 'body', color: INTRO_COLORS.cream },
      { text: 'HAPPY BIRTHDAY!!', font: 'head', color: INTRO_COLORS.pinkLight }
    ];
    drawIntroLines(out, birthday, reveal, Math.round(ROWS * 0.49), { lineGap: 3, alpha: fade });
  }

  // The personal sentence appears only after the birthday message has faded.
  const personalStart = 3.66;
  const personalRevealEnd = 6.22;
  const personalFadeStart = 7.18;
  const personalFadeEnd = 7.70;
  if (t >= personalStart && t < personalFadeEnd) {
    const personal = introLineDefs(
      "I know a simple birthday wish isn't enough, so I made something special just for you.",
      'body', INTRO_COLORS.cream, maxCols
    );
    const reveal = ease((t - personalStart) / (personalRevealEnd - personalStart));
    const fade = t <= personalFadeStart ? 1 : 1 - ease((t - personalFadeStart) / (personalFadeEnd - personalFadeStart));
    drawIntroLines(out, personal, reveal, Math.round(ROWS * 0.49), { lineGap: 2, alpha: fade });
  }

  // Suspense arrives next. The first line stays in place as the second forms.
  const suspense1Start = 7.82;
  const suspense1RevealEnd = 8.88;
  const suspense2Start = 9.24;
  const suspense2RevealEnd = 10.62;
  if (t >= suspense1Start) {
    const line1 = [{ text: 'No spoilers though...', font: body, color: INTRO_COLORS.pinkLight }];
    drawIntroLines(out, line1, ease((t - suspense1Start) / (suspense1RevealEnd - suspense1Start)), Math.round(ROWS * 0.45), { lineGap: 2 });
    if (t >= suspense2Start) {
      const line2 = [{ text: "You'll have to see it yourself!", font: body, color: INTRO_COLORS.cream }];
      drawIntroLines(out, line2, ease((t - suspense2Start) / (suspense2RevealEnd - suspense2Start)), Math.round(ROWS * 0.56), { lineGap: 2 });
    }
  }

  const buttonProgress = ease((t - 11.10) / 0.72);
  drawFireworks(out);
  if (transitionProgress > 0) drawOpenTransition(out, transitionProgress);
  paintIntro(out, buttonProgress * (1 - transitionProgress), t);
  const show = transitionProgress <= 0 && buttonProgress > 0.98;
  updateShowButton(show);
}

// ================================================================
// BACKGROUND MUSIC — ordered local playlist with folder upload fallback
// The project loads the five exact filenames directly from ./music/.
// The Songs button remains available for selecting a replacement folder.
// ================================================================
const backgroundMusic = new Audio();
backgroundMusic.preload = 'metadata';
backgroundMusic.volume = 0.24;
backgroundMusic.loop = false;

const DEFAULT_MUSIC_FILES = [
  // Exact filenames from the supplied music.zip. The backticks in track 1
  // are intentional and must not be converted to apostrophes.
  { name: "it`s like u can`t decide.mp3", path: "music/it`s like u can`t decide.mp3" },
  { name: 'close2me.mp3', path: 'music/close2me.mp3' },
  { name: '4Me 4Me.mp3', path: 'music/4Me 4Me.mp3' },
  { name: 'for me.mp3', path: 'music/for me.mp3' },
  { name: 'i want you to know.mp3', path: 'music/i want you to know.mp3' }
];

function musicPathUrl(path) {
  const encoded = path.split('/').map(part => encodeURIComponent(part).replace(/'/g, '%27')).join('/');
  return new URL(`./${encoded}`, document.baseURI).href;
}

let musicPlaylist = DEFAULT_MUSIC_FILES.map(track => ({
  name: track.name,
  candidates: [musicPathUrl(track.path)],
  url: musicPathUrl(track.path),
  source: 'project'
}));
let musicTrackIndex = 0;
let musicCandidateIndex = 0;
let musicObjectUrls = [];
let musicStartRequested = false;

const musicPlayer = document.createElement('section');
musicPlayer.id = 'backgroundMusicPlayer';
musicPlayer.setAttribute('aria-label', 'Background music player');
Object.assign(musicPlayer.style, {
  position: 'fixed',
  right: 'clamp(10px, 2vw, 20px)',
  bottom: 'clamp(10px, 2vw, 20px)',
  zIndex: '10002',
  display: 'none',
  alignItems: 'center',
  gap: '9px',
  maxWidth: 'calc(100vw - 20px)',
  padding: '9px 11px',
  border: '1px solid rgba(205, 196, 229, .30)',
  borderRadius: '13px',
  background: 'rgba(5, 6, 15, .78)',
  color: '#f5efff',
  font: '500 12px/1.25 system-ui, sans-serif',
  boxShadow: '0 5px 22px rgba(0,0,0,.34)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)'
});

const musicInfo = document.createElement('div');
Object.assign(musicInfo.style, {
  display: 'flex', flexDirection: 'column', gap: '2px',
  minWidth: '76px', maxWidth: 'clamp(90px, 17vw, 170px)',
  overflow: 'hidden'
});
const musicTrackLabel = document.createElement('span');
musicTrackLabel.textContent = 'Loading playlist…';
Object.assign(musicTrackLabel.style, {
  color: '#fffaff', fontWeight: '650', whiteSpace: 'nowrap',
  overflow: 'hidden', textOverflow: 'ellipsis'
});
const musicStatus = document.createElement('span');
musicStatus.textContent = 'Five songs · music/ folder';
Object.assign(musicStatus.style, {
  color: 'rgba(220, 211, 239, .72)', fontSize: '10px',
  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
});
musicInfo.append(musicTrackLabel, musicStatus);

const musicControls = document.createElement('div');
Object.assign(musicControls.style, { display: 'flex', alignItems: 'center', gap: '5px', flexShrink: '0' });

function makeMusicButton(label, title, minWidth = '31px') {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.title = title;
  button.setAttribute('aria-label', title);
  Object.assign(button.style, {
    minWidth, height: '30px', padding: '0 8px',
    border: '1px solid rgba(211, 199, 236, .24)',
    borderRadius: '8px', background: 'rgba(255,255,255,.07)',
    color: '#f7f0ff', font: '600 12px/1 system-ui, sans-serif',
    cursor: 'pointer'
  });
  button.addEventListener('pointerdown', event => event.stopPropagation());
  button.addEventListener('click', event => event.stopPropagation());
  return button;
}

const musicPrevious = makeMusicButton('‹', 'Previous song');
const musicPlay = makeMusicButton('▶', 'Play music', '34px');
const musicNext = makeMusicButton('›', 'Next song');
const musicChoose = makeMusicButton('Songs', 'Upload songs or choose your music folder', 'auto');

const musicFolderInput = document.createElement('input');
musicFolderInput.id = 'musicFolderInput';
musicFolderInput.type = 'file';
musicFolderInput.multiple = true;
musicFolderInput.accept = 'audio/*,.mp3,.m4a,.aac,.ogg,.oga,.opus,.wav,.flac,.webm,.m3';
musicFolderInput.setAttribute('webkitdirectory', '');
musicFolderInput.setAttribute('directory', '');
musicFolderInput.setAttribute('aria-label', 'Choose a folder containing music files');
Object.assign(musicFolderInput.style, {
  position: 'fixed', width: '1px', height: '1px', opacity: '0',
  pointerEvents: 'none', left: '-10000px', top: '-10000px'
});

musicControls.append(musicPrevious, musicPlay, musicNext, musicChoose);
musicPlayer.append(musicInfo, musicControls);
document.body.append(musicPlayer, musicFolderInput);

function showMusicPlayer() {
  musicPlayer.style.display = 'flex';
}

function updateMusicPlayer(statusText) {
  const track = musicPlaylist[musicTrackIndex];
  musicTrackLabel.textContent = track ? track.name : 'No songs loaded';
  musicTrackLabel.title = track ? track.name : '';
  if (statusText) musicStatus.textContent = statusText;
  musicPlay.textContent = backgroundMusic.paused ? '▶' : 'Ⅱ';
  musicPlay.title = backgroundMusic.paused ? 'Play music' : 'Pause music';
  musicPlay.setAttribute('aria-label', musicPlay.title);
  const disabled = musicPlaylist.length === 0;
  musicPrevious.disabled = disabled;
  musicPlay.disabled = disabled;
  musicNext.disabled = disabled;
  for (const button of [musicPrevious, musicPlay, musicNext]) {
    button.style.opacity = disabled ? '.42' : '1';
    button.style.cursor = disabled ? 'default' : 'pointer';
  }
}

function releaseMusicUrls() {
  for (const url of musicObjectUrls) URL.revokeObjectURL(url);
  musicObjectUrls = [];
}

// Browser-safe autoplay sequence:
// - The opening tap starts the selected track while muted (allowed by the
//   browser's user-activation policy).
// - The audio is unmuted only after the gift gate has fully disappeared.
// - The first audible track always starts at 0:00 and then advances in order.
function prepareMusicForGiftOpening() {
  if (musicStartRequested || !musicPlaylist.length) return;
  musicStartRequested = true;
  backgroundMusic.volume = 0.24;
  backgroundMusic.muted = true;
  setMusicTrack(0);
  try {
    const playAttempt = backgroundMusic.play();
    if (playAttempt && typeof playAttempt.catch === 'function') {
      playAttempt.catch(() => {
        musicStartRequested = false;
        backgroundMusic.muted = false;
        updateMusicPlayer('Press Play if music does not start');
      });
    }
  } catch (error) {
    musicStartRequested = false;
    backgroundMusic.muted = false;
    updateMusicPlayer('Press Play if music does not start');
  }
}

function startMusicAfterGiftOpen() {
  backgroundMusic.volume = 0.24;
  backgroundMusic.muted = false;
  if (!musicPlaylist.length) {
    updateMusicPlayer('No songs found · check music/');
    return;
  }

  if (musicStartRequested && !backgroundMusic.paused) {
    // It was playing silently during the lid animation. Start the audible
    // playback at the beginning of track one once the gift is fully open.
    try { backgroundMusic.currentTime = 0; } catch (_) { /* metadata may still be loading */ }
    updateMusicPlayer(`Playing · 1 of ${musicPlaylist.length}`);
    return;
  }

  // Fallback for browsers that reject the muted priming attempt. The visible
  // Play control remains available for the user to start it with a tap.
  if (!musicStartRequested) {
    updateMusicPlayer('Tap Play to start · five-song playlist');
    return;
  }
  playSelectedTrack();
}

function loadMusicCandidate(index) {
  const track = musicPlaylist[musicTrackIndex];
  if (!track) return false;
  if (index >= track.candidates.length) {
    updateMusicPlayer(`Not found: ${track.name} · check music/ folder`);
    return false;
  }
  musicCandidateIndex = index;
  backgroundMusic.pause();
  backgroundMusic.src = track.candidates[index];
  backgroundMusic.load();
  updateMusicPlayer(`${musicTrackIndex + 1} of ${musicPlaylist.length} · loading`);
  return true;
}

function setMusicTrack(index) {
  if (!musicPlaylist.length) return false;
  musicTrackIndex = (index + musicPlaylist.length) % musicPlaylist.length;
  musicCandidateIndex = 0;
  return loadMusicCandidate(0);
}

async function playSelectedTrack() {
  if (!musicPlaylist.length) {
    updateMusicPlayer('No songs loaded · use Songs');
    return;
  }
  try {
    await backgroundMusic.play();
    updateMusicPlayer(`Playing · ${musicTrackIndex + 1} of ${musicPlaylist.length}`);
  } catch (error) {
    // A missing local file is usually reported through the media error event.
    // Keep the selected song visible and make the expected folder clear.
    updateMusicPlayer(`Can't play ${musicPlaylist[musicTrackIndex].name} · check music/`);
  }
}

function moveMusicTrack(direction) {
  if (!musicPlaylist.length) return;
  const wasPlaying = !backgroundMusic.paused;
  setMusicTrack(musicTrackIndex + direction);
  if (wasPlaying) playSelectedTrack();
}

musicChoose.addEventListener('click', () => musicFolderInput.click());
musicFolderInput.addEventListener('change', () => {
  const supported = /\.(mp3|m3|m4a|aac|ogg|oga|opus|wav|flac|webm)$/i;
  const files = Array.from(musicFolderInput.files || []).filter(file => supported.test(file.name));
  const normalize = name => name.trim().toLowerCase()
    .replace(/\s+\.mp3$/i, '.mp3')
    .replace(/\.m3$/i, '.mp3')
    .replace(/`/g, "'");
  const priority = new Map([
    ["it's like u can't decide.mp3", 0],
    ['close2me.mp3', 1],
    ['4me 4me.mp3', 2],
    ['for me.mp3', 3],
    ['i want you to know.mp3', 4]
  ]);
  files.sort((a, b) => {
    const pa = priority.has(normalize(a.name)) ? priority.get(normalize(a.name)) : 100;
    const pb = priority.has(normalize(b.name)) ? priority.get(normalize(b.name)) : 100;
    return pa - pb || a.name.localeCompare(b.name);
  });

  backgroundMusic.pause();
  releaseMusicUrls();
  musicPlaylist = files.map(file => {
    const url = URL.createObjectURL(file);
    musicObjectUrls.push(url);
    return { name: file.name.trim(), candidates: [url], url, source: 'upload', path: file.webkitRelativePath || file.name };
  });
  musicTrackIndex = 0;

  if (!musicPlaylist.length) {
    backgroundMusic.removeAttribute('src');
    backgroundMusic.load();
    updateMusicPlayer('No MP3/audio files found');
    musicFolderInput.value = '';
    return;
  }
  setMusicTrack(0);
  updateMusicPlayer(`${musicPlaylist.length} uploaded song${musicPlaylist.length === 1 ? '' : 's'} · custom playlist`);
  musicFolderInput.value = '';
});

musicPrevious.addEventListener('click', () => moveMusicTrack(-1));
musicNext.addEventListener('click', () => moveMusicTrack(1));
musicPlay.addEventListener('click', () => {
  if (backgroundMusic.paused) playSelectedTrack();
  else backgroundMusic.pause();
});
backgroundMusic.addEventListener('play', () => updateMusicPlayer(`Playing · ${musicTrackIndex + 1} of ${musicPlaylist.length}`));
backgroundMusic.addEventListener('pause', () => updateMusicPlayer(musicPlaylist.length ? 'Paused' : 'No songs loaded'));
backgroundMusic.addEventListener('ended', () => {
  if (!musicPlaylist.length) return;
  setMusicTrack(musicTrackIndex + 1);
  playSelectedTrack();
});
backgroundMusic.addEventListener('error', () => {
  if (!musicPlaylist.length) return;
  const track = musicPlaylist[musicTrackIndex];
  if (track.source === 'project' && musicCandidateIndex + 1 < track.candidates.length) {
    // The default playlist uses the exact filenames directly inside music/.
    loadMusicCandidate(musicCandidateIndex + 1);
  } else {
    updateMusicPlayer(`Not found: ${track.name} · check music/ folder`);
  }
});

// Preload track one now; audible playback begins after the gift is opened.
setMusicTrack(0);
window.addEventListener('beforeunload', releaseMusicUrls);

function beginLetter() {
  if (appMode !== 'intro' || !introButtonShown) return;
  currentLetterPage = 0;
  updatePageNav(false);
  appMode = 'transition';
  transitionStart = performance.now();
  openCenter = [introButton.x + introButton.w / 2, introButton.y + introButton.h / 2];
  updateShowButton(false);
}
showBtn.addEventListener('click', beginLetter);
showBtn.addEventListener('mouseenter', () => { introHover = true; });
showBtn.addEventListener('mouseleave', () => { introHover = false; });
showBtn.addEventListener('focus', () => { introHover = true; });
showBtn.addEventListener('blur', () => { introHover = false; });

stage.addEventListener('pointerdown', event => {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = (event.clientX - rect.left) / rect.width * W;
  const y = (event.clientY - rect.top) / rect.height * H;
  if (x >= 0 && x <= W && y >= 0 && y <= H) spawnFirework(x, y);
});
window.addEventListener('resize', () => {
  resizeGalaxyBackground();
  if (introButtonShown) updateShowButton(true);
  if (appMode === 'letter') updatePageNav(lastT >= T_FIRE_END + 1.4);
  if (scrapbookVisible) {
    positionScrapbook();
    positionScrapbookControls();
    requestAnimationFrame(() => scrapbookPages.forEach(updatePageScrollIndicator));
  }
});

function restart() {
  if (scrapbookVisible) {
    cancelPageThreePeek();
    scrapbookVisible = false;
    scrapbookRoot.classList.remove('is-visible');
    scrapbookRoot.setAttribute('aria-hidden', 'true');
    scrapbookPages.forEach((page, i) => page.classList.toggle('active', i === 0));
    scrapbookPages.forEach(page => page.classList.remove('turn-out-forward', 'turn-out-back', 'turn-in-forward', 'turn-in-back'));
    scrapbookPageIndex = 0;
    currentLetterPage = 0;
    scrapbookTurning = false;
    scrapbookBurning = false;
    scrapbookFinished = false;
    scrapbookRoot.classList.remove('is-finished');
    window.clearTimeout(scrapbookUiTimer);
    scrapbookWrap.classList.remove('is-burning');
    scrapbookWrap.style.clipPath='';
    scrapbookWrap.style.display='';
    scrapbookBurnFx.style.display='none';
    scrapbookBurnCtx.clearRect(0,0,scrapbookBurnFx.width,scrapbookBurnFx.height);
    scrapbookGuide.style.display='none';
    scrapbookNav.style.display='none';
    scrapbookEnd.classList.remove('is-visible');
    scrapbookEnd.setAttribute('aria-hidden','true');
    canvas.style.visibility = 'visible';
    updateScrapbookControls();
  }
  if (appMode !== 'letter') {
    appMode = 'intro';
    introStartTime = performance.now();
    transitionStart = 0;
    introHover = false;
    updateShowButton(false);
    return;
  }
  startTime = performance.now();
  lastT = 0;
  currentLetterPage = 0;
  updatePageNav(false);
  st.burst = false; st.click = false; st.hot = false;
  sparks = []; smoke = []; bits = [];
  BGC.clear();
  for (const row of HEAT) row.fill(0);
}
let startTime = performance.now() + 100;
let lastT = 0;
let nextFrame = startTime;
let rafId = 0;
function tick(now) {
  fxClock = now / 1000;
  if (now >= nextFrame) {
    if (appMode === 'locked') {
      // Show only the animated galaxy while the gift is still closed/opening.
      // An empty intro frame prevents any message text from progressing behind it.
      paintIntro(new Map(), 0, now / 1000);
      updateShowButton(false);
      nextFrame = now + 1000 / FPS;
    } else if (appMode === 'intro') {
      const introT = Math.max(0, (now - introStartTime) / 1000);
      renderIntro(introT, 0);
    } else if (appMode === 'transition') {
      const introT = Math.max(0, (now - introStartTime) / 1000);
      const p = clamp((now - transitionStart) / 560);
      renderIntro(introT, p);
      if (p >= 1) {
        appMode = 'letter';
        startTime = now + 100;
        lastT = 0;
        nextFrame = now + 100;
      }
    } else {
      const t = Math.max(0, (now - startTime) / 1000);
      const dt = clamp(t - lastT, 0, 0.1);
      lastT = t;
      render(t, dt);
      nextFrame = now + 1000 / FPS;
    }
    if (appMode !== 'letter' || now >= nextFrame) nextFrame = Math.max(nextFrame, now + 1000 / FPS);
  }
  rafId = requestAnimationFrame(tick);
}
window.addEventListener('keydown', event => {
  if (event.key === 'r' || event.key === 'R') { event.preventDefault(); restart(); }
  // Escape closes the Tkinter window in the Python version. Browsers cannot
  // close a tab they did not open, so Escape has no browser-side equivalent.
});
requestAnimationFrame(tick);
})();
