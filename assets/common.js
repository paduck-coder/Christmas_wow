"use strict";
// 공통 도구. data/*.js보다 먼저 불러와요.

const SITE = "크리스마스 상자 100";
const KINDS = {
  test: { label: "유형 테스트", color: "#E5484D", bg: "#FFB0AE" },
  cup: { label: "월드컵", color: "#3B8BE0", bg: "#A9D4FF" },
  pick: { label: "뽑기", color: "#F0A30A", bg: "#FFD95C" },
  quiz: { label: "퀴즈", color: "#8B6CF0", bg: "#D3C6FF" },
  bal: { label: "밸런스 게임", color: "#F27A2E", bg: "#FFC59C" },
  gen: { label: "이름 짓기", color: "#2FAE6A", bg: "#A8E6C2" },
  bingo: { label: "빙고", color: "#EE5F92", bg: "#FFB8CF" },
  card: { label: "카드", color: "#C9373E", bg: "#F5A3A0" },
  dday: { label: "디데이", color: "#1FA394", bg: "#9EE3DA" },
};
const BOX = [];
const BY_ID = {};
function add(kind, id, title, sub, data) {
  const b = Object.assign({ kind, id, title, sub }, data);
  BOX.push(b);
  BY_ID[id] = b;
}
function lines(s) { return s.split("\n").map(l => l.trim()).filter(Boolean); }

// 종류가 골고루 섞이도록 번호를 매겨요. 1번은 메인 테스트.
function finalize() {
  if (BOX[0] && BOX[0].num) return;
  const order = Object.keys(KINDS);
  const groups = {};
  BOX.forEach(b => (groups[b.kind] = groups[b.kind] || []).push(b));
  const keyed = [];
  for (const k of order) (groups[k] || []).forEach((b, i, a) => keyed.push([b.id === "xmas16" ? -1 : (i + 0.5) / a.length, order.indexOf(k), b]));
  keyed.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  keyed.forEach(([, , b], i) => { b.num = i + 1; });
  BOX.sort((a, b) => a.num - b.num);
}

const $ = (s, r = document) => r.querySelector(s);
// 문자열은 늘 텍스트로만 넣어요(링크로 들어온 이름이 HTML로 해석되지 않게).
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

const store = {
  get(k, d) { try { const v = localStorage.getItem("xbox-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("xbox-" + k, JSON.stringify(v)); } catch (e) { /* 저장 안 돼도 진행 */ } },
};

function hashStr(s) {
  let x = 2166136261;
  for (const ch of s) { x ^= ch.codePointAt(0); x = Math.imul(x, 16777619) >>> 0; }
  return x >>> 0;
}
function dateKey(d = new Date()) { return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
function cleanName(s) { return String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 12); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// 크리스마스까지 남은 날(달력 기준)
function daysToXmas(now = new Date()) {
  let y = now.getFullYear();
  const today = Date.UTC(y, now.getMonth(), now.getDate());
  if (today > Date.UTC(y, 11, 25)) y++;
  return Math.round((Date.UTC(y, 11, 25) - today) / 864e5);
}

// 링크 상태
function hp() { return new URLSearchParams(location.hash.slice(1)); }
function linkWith(params) {
  const u = new URL(location.href);
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== "" && v != null) p.set(k, v);
  u.hash = p.toString();
  return u.toString();
}
function clearHash() { history.replaceState(null, "", location.pathname + location.search); }
function pack(o) {
  const bytes = new TextEncoder().encode(JSON.stringify(o));
  let s = ""; bytes.forEach(b => { s += String.fromCharCode(b); });
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unpack(s) {
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
  } catch (e) { return null; }
}

// 방문 통계(GoatCounter). config.js의 주소가 채워졌을 때만 동작해요.
const GC_ON = typeof GOATCOUNTER === "string" && /^https:\/\/[a-z0-9][a-z0-9-]*\.goatcounter\.com\/count$/i.test(GOATCOUNTER);
const gcQueue = [];
function gc() { return window.goatcounter && window.goatcounter.count ? window.goatcounter : null; }
function initStats(path) {
  if (!GC_ON) return;
  window.goatcounter = { no_onload: true };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = GOATCOUNTER;
  s.onload = () => { const g = gc(); if (!g) return; g.count({ path }); gcQueue.splice(0).forEach(o => g.count(o)); };
  document.head.append(s);
}
function track(name) {
  if (!GC_ON) return;
  const o = { path: name, title: name, event: true };
  const g = gc();
  if (g) g.count(o); else gcQueue.push(o);
}

let toastEl, toastTimer;
function toast(msg) {
  if (!toastEl) { toastEl = h("div", { class: "toast", role: "status", "aria-live": "polite" }); document.body.append(toastEl); }
  toastEl.textContent = msg;
  toastEl.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("on"), 2600);
}

async function shareLink(url, text, ev) {
  track(ev);
  if (navigator.share && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ title: document.title, text, url }); return; }
    catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(url); toast("링크를 복사했어요. 메신저에 붙여 넣어 보내세요."); }
  catch (e) { window.prompt("이 링크를 복사해서 보내세요", url); }
}

function openedSet() { return new Set(store.get("opened", [])); }
function markOpened(id) { const s = openedSet(); s.add(id); store.set("opened", [...s]); }

// 상자 한 칸: 종류별 포장지로 싼 선물 상자 + 이름표
function door(b, isOpen) {
  return h("a", {
    class: `door${isOpen ? " open" : ""}${b.id === "xmas16" ? " big" : ""}`,
    href: `play.html?id=${encodeURIComponent(b.id)}`,
    "data-kind": b.kind,
    "aria-label": `${b.num}번 상자, ${KINDS[b.kind].label}, ${b.title}${isOpen ? ", 열어 봄" : ""}`,
  },
    h("span", { class: "box", "aria-hidden": "true" }, h("span", { class: "no" }, String(b.num)), isOpen ? h("span", { class: "seen" }, "열어 봄") : null),
    h("span", { class: "tag", "aria-hidden": "true" },
      h("span", { class: "kd" }, KINDS[b.kind].label),
      h("span", { class: "ttl" }, b.title),
      b.id === "xmas16" ? h("span", { class: "big-sub" }, b.sub) : null));
}

// 결과 이미지(1080×1350)
const F_SIGN = '"Jua", "Apple SD Gothic Neo", sans-serif';
const F_FORM = '"IBM Plex Sans KR", "Apple SD Gothic Neo", sans-serif';
function wrapText(g, text, maxW) {
  const out = [];
  for (const para of String(text).split("\n")) {
    let line = "";
    for (const word of para.split(" ")) {
      const t = line ? line + " " + word : word;
      if (g.measureText(t).width <= maxW) { line = t; continue; }
      if (line) out.push(line);
      line = "";
      for (const ch of word) {
        if (g.measureText(line + ch).width > maxW && line) { out.push(line); line = ch; } else line += ch;
      }
    }
    out.push(line);
  }
  return out;
}
function roundRect(g, x, y, w, hgt, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + hgt, r); g.arcTo(x + w, y + hgt, x, y + hgt, r);
  g.arcTo(x, y + hgt, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
async function saveImage(b, { who = "", big, sub = "", art = "" }) {
  track(b.id + "-image");
  try { await document.fonts.ready; } catch (e) { /* 기본 글꼴로 그려요 */ }
  const W = 1080, H = 1350, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d"), K = KINDS[b.kind], PEN = "#17193B";
  g.fillStyle = K.bg; g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,255,255,.35)";
  for (let y = 0; y < H; y += 60) for (let x = (y / 60) % 2 ? 30 : 0; x < W; x += 60) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  const X = 100, Y = 150, BW = W - 200, BH = H - 330;
  g.save(); g.translate(W / 2, Y + BH / 2); g.rotate(0.025); g.fillStyle = K.color; roundRect(g, -BW / 2, -BH / 2 + 10, BW, BH, 28); g.fill(); g.restore();
  g.fillStyle = PEN; roundRect(g, X, Y + 14, BW, BH, 28); g.fill();
  g.fillStyle = "#fff"; g.strokeStyle = PEN; g.lineWidth = 6; roundRect(g, X, Y, BW, BH, 28); g.fill(); g.stroke();
  const sticker = (t, x, y, size, fill) => {
    g.font = `${size}px ${F_SIGN}`; g.lineJoin = "round";
    g.strokeStyle = PEN; g.lineWidth = size * .2; g.strokeText(t, x, y + size * .09); g.fillStyle = PEN; g.fillText(t, x, y + size * .09);
    g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y);
  };
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  sticker(`${b.num}번 상자`, W / 2, Y + 100, 54, K.color);
  g.fillStyle = PEN; g.font = `500 36px ${F_FORM}`;
  let y = Y + 180;
  for (const l of wrapText(g, b.title, BW - 140)) { g.fillText(l, W / 2, y); y += 48; }
  if (art && typeof artImage === "function") {
    const img = await artImage(art), cy = y + 120, r = 104;
    g.fillStyle = PEN; g.beginPath(); g.arc(W / 2, cy + 12, r, 0, 7); g.fill();
    g.fillStyle = K.bg; g.strokeStyle = PEN; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, cy, r, 0, 7); g.fill(); g.stroke();
    if (img) g.drawImage(img, W / 2 - 78, cy - 82, 156, 164);
    y += 262;
  }
  if (who) { g.fillStyle = K.color; g.font = `40px ${F_SIGN}`; g.fillText(who, W / 2, y + 36); y += 66; }
  g.font = `92px ${F_SIGN}`;
  let size = 92, bl = wrapText(g, big, BW - 140);
  if (bl.length > 3) { size = 70; g.font = `70px ${F_SIGN}`; bl = wrapText(g, big, BW - 140); }
  y += art ? 96 : 110;
  bl.slice(0, 3).forEach(l => {
    const w = g.measureText(l).width;
    g.fillStyle = "#FFE45C"; g.fillRect(W / 2 - w / 2 - 10, y - size * .42, w + 20, size * .46);
    g.fillStyle = PEN; g.fillText(l, W / 2, y); y += size * 1.22;
  });
  g.fillStyle = "#3a3d5c"; g.font = `400 36px ${F_FORM}`;
  y += 16;
  const sl = wrapText(g, sub, BW - 160).filter((l, i, a) => l || (a[i - 1] && i < a.length - 1));
  for (let i = 0; i < sl.length; i++) {
    const last = y + 54 > Y + BH - 50;
    if (y > Y + BH - 50) break;
    g.fillText(last && i < sl.length - 1 ? sl[i].replace(/.$/, "…") : sl[i], W / 2, y); y += 54;
  }
  sticker(SITE, W / 2, H - 80, 58, "#fff");
  c.toBlob(blob => {
    if (!blob) { toast("이미지를 만들지 못했어요. 화면을 캡처해 주세요."); return; }
    const a = h("a", { href: URL.createObjectURL(blob), download: `christmas-box-${b.num}.png` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("이미지를 저장했어요.");
  }, "image/png");
}

// 가로로 넘기는 줄(종류 필터, 예시 문구)을 마우스로도 끌어서 넘길 수 있게 해요.
function dragScroll(el) {
  let down = false, moved = false, sx = 0, sl = 0;
  el.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = el.scrollLeft;
  });
  window.addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) { moved = true; el.classList.add("dragging"); }
    if (moved) el.scrollLeft = sl - dx;
  });
  window.addEventListener("pointerup", () => { down = false; el.classList.remove("dragging"); });
  el.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  el.addEventListener("wheel", e => {
    if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault(); el.scrollLeft += e.deltaY;
  }, { passive: false });
}
