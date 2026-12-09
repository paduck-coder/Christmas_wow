"use strict";
// 상자 하나를 여는 화면. play.html?id=상자이름#공유상태

finalize();
const B = BY_ID[new URLSearchParams(location.search).get("id") || ""];
const app = $("#app");
let body;

function screen(...kids) { body.replaceChildren(...kids.flat().filter(Boolean)); }
function btn(text, onclick, cls = "btn") { return h("button", { type: "button", class: cls, onclick }, text); }
function row(...kids) { return h("div", { class: "row" }, ...kids); }
function lead(t) { return h("p", { class: "lead" }, t); }
function banner(t) { return h("p", { class: "banner" }, t); }
function whoLabel(n, fromLink, mine = "나의 결과") { return fromLink ? `${n || "친구"}님의 결과` : n ? `${n}님의 결과` : mine; }
function progress(i, n) {
  return h("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(n), "aria-valuenow": String(i) },
    h("span", { style: `width:${(i / n) * 100}%` }), h("b", null, `${i + 1} / ${n}`));
}
function nameField(label = "이름이나 별명") {
  const input = h("input", { type: "text", maxlength: "12", autocomplete: "nickname", value: store.get("name", ""), placeholder: "예: 눈송이" });
  input.addEventListener("input", () => store.set("name", cleanName(input.value)));
  return { el: h("label", { class: "field" }, h("span", null, label), input), value: () => cleanName(input.value) };
}
// 친구 링크로 들어왔을 때, 내가 끝까지 해 보면 비교해 주려고 잠깐 기억해 둬요.
const FKEY = "xbox-friend-" + (B ? B.id : "");
function friend() { try { return JSON.parse(sessionStorage.getItem(FKEY)); } catch (e) { return null; } }
function setFriend(o) { try { sessionStorage.setItem(FKEY, JSON.stringify(o)); } catch (e) { /* 비교만 빠져요 */ } }

const E = {};

/* 유형 테스트 */
E.test = () => {
  const P = hp(), a = P.get("a") || "", n = cleanName(P.get("n"));
  if (new RegExp(`^[ab]{${B.qs.length}}$`).test(a)) { track(B.id + "-from-link"); return testResult(a, n, true); }
  testIntro();
};
function testIntro() {
  const f = friend(), nf = nameField();
  screen(
    f ? banner(`${f.n || "친구"}님의 결과와 비교해 드릴게요. 끝까지 답해 보세요.`) : null,
    lead(`질문 ${B.qs.length}개에 답하면 ${Object.keys(B.types).length}가지 유형 중 하나가 나와요.`),
    nf.el, row(btn("시작하기", () => testRun(nf.value()))));
}
function testRun(name) {
  const ans = [], N = B.qs.length;
  const step = () => {
    const i = ans.length;
    if (i === N) { track(B.id + "-done"); return testResult(ans.join(""), name, false); }
    const [, q, A, Bq] = B.qs[i];
    const opts = [["a", A], ["b", Bq]];
    if (hashStr(B.id + i) % 2) opts.reverse();
    screen(progress(i, N), h("h2", { class: "q" }, q),
      h("div", { class: "opts" }, opts.map(([v, t]) => btn(t, () => { ans.push(v); step(); }, "opt"))),
      i ? btn("이전 질문으로", () => { ans.pop(); step(); }, "text-btn") : null);
  };
  step();
}
function testCode(a) {
  const cnt = B.axes.map(() => [0, 0]);
  [...a].forEach((v, i) => { cnt[B.qs[i][0]][v === "a" ? 0 : 1]++; });
  return { code: cnt.map((c, k) => (c[0] >= c[1] ? B.axes[k][0] : B.axes[k][1])).join(""), cnt };
}
function testResult(a, n, fromLink) {
  const { code, cnt } = testCode(a), t = B.types[code], who = whoLabel(n, fromLink);
  const bars = h("div", { class: "bars" }, B.axes.map((ax, k) => {
    const tot = cnt[k][0] + cnt[k][1] || 1, p = Math.round((cnt[k][0] / tot) * 100);
    return h("div", { class: "bar" },
      h("span", { class: p >= 50 ? "on" : "" }, ax[2]),
      h("i", { style: `--p:${p}%` }, h("b")),
      h("span", { class: p < 50 ? "on" : "" }, ax[3]));
  }));
  let mate = null;
  if (B.axes.length === 4) {
    const m = [...code]; m[1] = m[1] === B.axes[1][0] ? B.axes[1][1] : B.axes[1][0];
    mate = h("p", { class: "mate" }, h("b", null, "잘 맞는 유형 "), B.types[m.join("")][0], " (같은 분위기, 다른 속도)");
  }
  let compare = null;
  const f = !fromLink && friend();
  if (f && f.a && f.a.length === a.length) {
    const fc = testCode(f.a).code, same = [...code].filter((c, i) => c === fc[i]).length;
    compare = h("div", { class: "compare" }, `${f.n || "친구"}님은 ${B.types[fc][0]}. ${B.axes.length}가지 중 ${same}가지가 같아요.`);
  }
  screen(
    artEl(artFor(B, t[0])),
    h("p", { class: "who" }, who),
    h("div", { class: "result-name" }, t[0]),
    h("p", { class: "result-line" }, t[1]),
    bars, h("p", { class: "desc" }, t[2]), mate, compare,
    fromLink
      ? row(btn("나도 해 보기", () => { setFriend({ a, n }); clearHash(); testIntro(); }))
      : row(
        btn("결과 링크 보내기", () => shareLink(linkWith({ a, n }), `${who}: ${t[0]}`, B.id + "-share")),
        btn("이미지로 저장", () => saveImage(B, { who, big: t[0], sub: `${t[1]}\n\n${t[2]}`, art: artFor(B, t[0]) }), "btn ghost"),
        btn("다시 하기", testIntro, "text-btn")));
}

/* 월드컵 */
function cupItems() { return B.items.slice(0, 2 ** Math.floor(Math.log2(B.items.length))); }
E.cup = () => {
  const P = hp(), c = P.get("c");
  if (c !== null && /^\d+$/.test(c) && +c < cupItems().length) {
    track(B.id + "-from-link"); setFriend({ c: +c, n: cleanName(P.get("n")) }); clearHash();
  }
  cupIntro();
};
function cupIntro() {
  const f = friend(), nf = nameField(), items = cupItems();
  screen(
    f ? banner(`${f.n || "친구"}님이 고른 1등은 끝까지 해 보면 알려 드릴게요.`) : null,
    lead(`후보 ${items.length}개가 둘씩 맞붙어요. 마지막 하나가 남을 때까지 더 좋은 쪽을 고르세요.`),
    h("ul", { class: "chips" }, items.map(x => h("li", null, x))),
    nf.el, row(btn("시작하기", cupRun)));
}
function cupRun() {
  let round = shuffle(cupItems().map((_, i) => i)), next = [], k = 0, second = null;
  const pick = (w, l) => {
    next.push(w);
    if (round.length === 2) second = l;
    k++;
    if (k * 2 >= round.length) { round = next; next = []; k = 0; }
    step();
  };
  const step = () => {
    if (round.length === 1) { track(B.id + "-done"); return cupEnd(round[0], second); }
    const x = round[k * 2], y = round[k * 2 + 1], L = round.length;
    const label = L === 2 ? "결승" : L === 4 ? "준결승" : `${L}강`;
    screen(h("p", { class: "round" }, L === 2 ? label : `${label} ${k + 1}번째 / ${L / 2}`),
      h("div", { class: "vs" },
        btn(B.items[x], () => pick(x, y), "side red"),
        h("b", { class: "vs-mark", "aria-hidden": "true" }, "VS"),
        btn(B.items[y], () => pick(y, x), "side green")));
  };
  step();
}
function cupEnd(w, second) {
  const f = friend(), n = store.get("name", "");
  screen(
    artEl(artFor(B, B.items[w])),
    h("p", { class: "who" }, n ? `${n}님의 1등` : "나의 1등"),
    h("div", { class: "result-name trophy" }, B.items[w]),
    second != null ? lead(`아깝게 2등은 ${B.items[second]}`) : null,
    f ? h("div", { class: "compare" }, `${f.n || "친구"}님의 1등은 ${B.items[f.c]}. ${f.c === w ? "똑같이 골랐어요!" : "서로 달랐어요."}`) : null,
    row(
      btn("결과 링크 보내기", () => shareLink(linkWith({ c: w, n }), `${B.title} 1등: ${B.items[w]}`, B.id + "-share")),
      btn("이미지로 저장", () => saveImage(B, { who: n ? `${n}님의 1등` : "나의 1등", big: B.items[w], sub: second != null ? `2등은 ${B.items[second]}` : "", art: artFor(B, B.items[w]) }), "btn ghost"),
      btn("다시 하기", cupIntro, "text-btn")));
}

/* 뽑기 */
E.pick = () => {
  const P = hp(), i = P.get("i");
  if (i !== null && /^\d+$/.test(i) && B.items[+i]) { track(B.id + "-from-link"); return pickResult(+i, cleanName(P.get("n")), true); }
  pickIntro();
};
function pickIntro() {
  const nf = B.mode === "random" ? null : nameField();
  const msg = B.mode === "daily" ? "이름을 쓰면 오늘의 결과가 나와요. 내일 다시 오면 바뀌어요."
    : B.mode === "name" ? "이름을 쓰면 나만의 결과가 나와요. 같은 이름은 늘 같은 결과예요."
      : `${B.items.length}개 중 하나를 뽑아요.`;
  screen(lead(msg), nf && nf.el, row(btn("뽑기", () => {
    const n = nf ? nf.value() : "";
    if (nf && !n) { toast("이름을 먼저 써 주세요."); return; }
    const idx = pickIndex(n);
    spin(idx, () => pickResult(idx, n, false));
  })));
}
let lastPick = -1;
function pickIndex(n) {
  const L = B.items.length;
  if (B.mode === "daily") return hashStr(`${n}|${dateKey()}|${B.id}`) % L;
  if (B.mode === "name") return hashStr(`${n}|${B.id}`) % L;
  let r;
  do { r = Math.floor(Math.random() * L); } while (L > 1 && r === lastPick);
  return (lastPick = r);
}
function spin(idx, done) {
  if (reduced()) return done();
  const el = h("div", { class: "spin", "aria-hidden": "true" });
  screen(el);
  let t = 0;
  const iv = setInterval(() => { el.textContent = B.items[(idx + ++t) % B.items.length][0]; }, 70);
  setTimeout(() => { clearInterval(iv); done(); }, 900);
}
function pickResult(i, n, fromLink) {
  const [name, desc] = B.items[i];
  if (!fromLink) track(B.id + "-done");
  const who = whoLabel(n, fromLink, "뽑은 결과") + (B.mode === "daily" && !fromLink ? ` (${new Date().getMonth() + 1}월 ${new Date().getDate()}일)` : "");
  const again = B.mode === "random"
    ? btn("다시 뽑기", () => { const j = pickIndex(""); spin(j, () => pickResult(j, "", false)); }, "text-btn")
    : btn("다른 이름으로", pickIntro, "text-btn");
  screen(
    artEl(artFor(B, name + " " + desc)),
    h("p", { class: "who" }, who),
    h("div", { class: "result-name" }, name),
    desc ? h("p", { class: "result-line" }, desc) : null,
    fromLink
      ? row(btn(B.mode === "random" ? "나도 뽑기" : "내 결과 보기", () => { clearHash(); pickIntro(); }))
      : row(
        btn("링크 보내기", () => shareLink(linkWith({ i, n }), `${B.title}: ${name}`, B.id + "-share")),
        btn("이미지로 저장", () => saveImage(B, { who, big: name, sub: desc, art: artFor(B, name + " " + desc) }), "btn ghost"),
        again));
}

/* 퀴즈 */
E.quiz = () => {
  const P = hp(), s = P.get("s");
  if (s !== null && /^\d+$/.test(s) && +s <= B.qs.length) {
    track(B.id + "-from-link"); setFriend({ s: +s, n: cleanName(P.get("n")) }); clearHash();
  }
  quizIntro();
};
function quizIntro() {
  const f = friend(), nf = nameField();
  screen(
    f ? banner(`${f.n || "친구"}님은 ${B.qs.length}문제 중 ${f.s}개를 맞혔어요. 이겨 보세요!`) : null,
    lead(`${B.qs.length}문제예요. 답을 고르면 바로 정답과 해설이 나와요.`),
    nf.el, row(btn("시작하기", () => quizRun(nf.value()))));
}
function quizRun(name) {
  let i = 0, score = 0;
  const step = () => {
    if (i === B.qs.length) { track(B.id + "-done"); return quizEnd(score, name); }
    const [q, opts, ans, why] = B.qs[i];
    const fb = h("p", { class: "feedback", hidden: true, "aria-live": "polite" });
    const nx = btn(i === B.qs.length - 1 ? "점수 보기" : "다음 문제", () => { i++; step(); });
    nx.hidden = true;
    const buttons = opts.map((o, j) => btn(o, () => {
      buttons.forEach((b, k) => { b.disabled = true; if (k === ans) b.classList.add("right"); else if (k === j) b.classList.add("wrong"); });
      if (j === ans) score++;
      fb.replaceChildren(h("b", null, j === ans ? "정답이에요. " : "아쉬워요. "), why);
      fb.hidden = false; nx.hidden = false; nx.focus();
    }, "opt"));
    screen(progress(i, B.qs.length), h("h2", { class: "q" }, q),
      h("div", { class: "opts" + (opts.length === 2 ? " two" : "") }, buttons), fb, row(nx));
  };
  step();
}
function quizEnd(s, n) {
  const N = B.qs.length, f = friend();
  const msg = s === N ? "만점! 크리스마스 박사예요." : s >= N * 0.6 ? "꽤 잘 아는 편이에요." : s > 0 ? "이제 알았으니 다음엔 만점이에요." : "괜찮아요, 오늘 다 배웠잖아요.";
  const who = n ? `${n}님의 점수` : "나의 점수";
  screen(
    artEl(s >= N * 0.6 ? "trophy" : "snowman"), h("p", { class: "who" }, who), h("div", { class: "score" }, `${s} / ${N}`), lead(msg),
    f ? h("div", { class: "compare" }, `${f.n || "친구"}님은 ${f.s}개. ${s > f.s ? "내가 이겼어요!" : s === f.s ? "비겼어요." : "친구가 이겼어요."}`) : null,
    row(
      btn("점수 링크 보내기", () => shareLink(linkWith({ s, n }), `${B.title} ${s}/${N}`, B.id + "-share")),
      btn("이미지로 저장", () => saveImage(B, { who, big: `${s} / ${N}`, sub: msg, art: s >= N * 0.6 ? "trophy" : "snowman" }), "btn ghost"),
      btn("다시 풀기", quizIntro, "text-btn")));
}

/* 밸런스 게임 */
E.bal = () => {
  const P = hp(), p = P.get("p") || "";
  if (new RegExp(`^[ab]{${B.qs.length}}$`).test(p)) {
    track(B.id + "-from-link"); setFriend({ p, n: cleanName(P.get("n")) }); clearHash();
  }
  balIntro();
};
function balIntro() {
  const f = friend(), nf = nameField();
  screen(
    f ? banner(`${f.n || "친구"}님의 선택이 도착했어요. 다 고르고 나면 얼마나 같은지 보여 드려요.`) : null,
    lead(`둘 중 하나만 고를 수 있어요. 모두 ${B.qs.length}문제예요.`),
    nf.el, row(btn("시작하기", () => balRun(nf.value()))));
}
function balRun(name) {
  const ans = [];
  const step = () => {
    const i = ans.length;
    if (i === B.qs.length) { track(B.id + "-done"); return balEnd(ans.join(""), name); }
    const [A, Bq] = B.qs[i];
    screen(progress(i, B.qs.length),
      h("div", { class: "vs" },
        btn(A, () => { ans.push("a"); step(); }, "side red"),
        h("b", { class: "vs-mark", "aria-hidden": "true" }, "VS"),
        btn(Bq, () => { ans.push("b"); step(); }, "side green")),
      i ? btn("이전 문제로", () => { ans.pop(); step(); }, "text-btn") : null);
  };
  step();
}
function balEnd(p, n) {
  const f = friend(), hasF = f && f.p && f.p.length === p.length;
  const same = hasF ? [...p].filter((c, i) => c === f.p[i]).length : 0;
  const list = h("ol", { class: "picks" }, B.qs.map((q, i) => {
    const mine = q[p[i] === "a" ? 0 : 1];
    return h("li", { class: hasF ? (p[i] === f.p[i] ? "same" : "diff") : "" },
      h("b", null, mine), h("span", null, ` (${q[p[i] === "a" ? 1 : 0]} 대신)`),
      hasF && p[i] !== f.p[i] ? h("em", null, `${f.n || "친구"}님은 ${q[f.p[i] === "a" ? 0 : 1]}`) : null);
  }));
  screen(
    artEl(hasF ? (same / p.length >= .5 ? "heart" : "party") : artFor(B, B.title)),
    h("p", { class: "who" }, n ? `${n}님의 선택` : "나의 선택"),
    hasF ? h("div", { class: "score" }, `${Math.round((same / p.length) * 100)}% 같아요`) : null,
    hasF ? lead(`${f.n || "친구"}님과 ${p.length}문제 중 ${same}문제를 똑같이 골랐어요.`) : lead("링크를 보내면 친구가 고른 것과 비교할 수 있어요."),
    list,
    row(
      btn("내 선택 링크 보내기", () => shareLink(linkWith({ p, n }), `${B.title}, 나랑 얼마나 같을까?`, B.id + "-share")),
      btn("다시 하기", balIntro, "text-btn")));
}

/* 이름 짓기 */
E.gen = () => {
  const n = cleanName(hp().get("n"));
  if (n) { track(B.id + "-from-link"); return genResult(n, true); }
  genIntro();
};
function genIntro() {
  const nf = nameField();
  screen(lead("이름을 쓰면 만들어 드려요. 같은 이름은 늘 같은 결과예요."), nf.el,
    row(btn("만들기", () => { const n = nf.value(); if (!n) { toast("이름을 먼저 써 주세요."); return; } track(B.id + "-done"); genResult(n, false); })));
}
function genMake(n) {
  const picked = B.parts.map((p, k) => p[hashStr(`${n}|${B.id}|${k}`) % p.length]);
  const fill = f => f.replace(/\{(\d|n)\}/g, (_, k) => (k === "n" ? n : picked[+k]));
  return { big: fill(B.fmt), sub: fill(B.sfmt) };
}
function genResult(n, fromLink) {
  const { big, sub } = genMake(n), who = `${n}님의 결과`;
  screen(
    artEl(artFor(B, big)), h("p", { class: "who" }, who), h("div", { class: "result-name" }, big), sub ? h("p", { class: "result-line" }, sub) : null,
    fromLink
      ? row(btn("나도 만들기", () => { clearHash(); genIntro(); }))
      : row(
        btn("링크 보내기", () => shareLink(linkWith({ n }), `${B.title}: ${big}`, B.id + "-share")),
        btn("이미지로 저장", () => saveImage(B, { who, big, sub, art: artFor(B, big) }), "btn ghost"),
        btn("다른 이름으로", genIntro, "text-btn")));
}

/* 빙고 */
function bingoLines(s) {
  const at = (r, c) => s[r * 4 + c] === "1";
  let n = 0;
  for (let i = 0; i < 4; i++) {
    if ([0, 1, 2, 3].every(j => at(i, j))) n++;
    if ([0, 1, 2, 3].every(j => at(j, i))) n++;
  }
  if ([0, 1, 2, 3].every(j => at(j, j))) n++;
  if ([0, 1, 2, 3].every(j => at(j, 3 - j))) n++;
  return n;
}
function bingoBoard(s, onTap) {
  return h("div", { class: "board" }, B.cells.map((c, i) => onTap
    ? h("button", { type: "button", class: "cell" + (s[i] === "1" ? " on" : ""), "aria-pressed": s[i] === "1" ? "true" : "false", onclick: () => onTap(i) }, c)
    : h("div", { class: "cell" + (s[i] === "1" ? " on" : "") }, c)));
}
function bingoCount(s) {
  const L = bingoLines(s), m = [...s].filter(x => x === "1").length;
  return h("div", { class: "bingo-count" }, L ? artEl(L >= 3 ? "trophy" : "star") : null, h("b", null, L ? `빙고 ${L}줄` : "아직 빙고 전"), `도장 ${m}개`);
}
E.bingo = () => {
  const P = hp(), bb = P.get("b") || "";
  if (/^[01]{16}$/.test(bb)) { track(B.id + "-from-link"); return bingoView(bb, cleanName(P.get("n"))); }
  bingoMine();
};
function bingoMine() {
  let s = store.get("bingo-" + B.id, "0".repeat(16));
  if (!/^[01]{16}$/.test(s)) s = "0".repeat(16);
  let confirmClear = false;
  const draw = () => {
    screen(
      lead("해 본 칸을 눌러 도장을 찍으세요. 가로, 세로, 대각선 한 줄을 채우면 빙고예요."),
      bingoBoard(s, i => {
        const before = bingoLines(s);
        s = s.slice(0, i) + (s[i] === "1" ? "0" : "1") + s.slice(i + 1);
        store.set("bingo-" + B.id, s);
        if (bingoLines(s) > before) { track(B.id + "-bingo"); toast(`빙고! ${bingoLines(s)}줄 완성`); }
        draw();
      }),
      bingoCount(s),
      row(
        btn("내 빙고판 링크 보내기", () => shareLink(linkWith({ b: s, n: store.get("name", "") }), `${B.title} 빙고 ${bingoLines(s)}줄`, B.id + "-share")),
        btn(confirmClear ? "정말 비울까요? 한 번 더 누르세요" : "판 비우기", () => {
          if (!confirmClear) { confirmClear = true; return draw(); }
          s = "0".repeat(16); store.set("bingo-" + B.id, s); confirmClear = false; draw();
        }, "text-btn")));
  };
  draw();
}
function bingoView(s, n) {
  screen(h("p", { class: "who" }, `${n || "친구"}님의 빙고판`), bingoBoard(s, null), bingoCount(s),
    row(btn("내 빙고판 열기", () => { clearHash(); bingoMine(); })));
}

/* 카드 */
function cardEl({ t, f, m }) {
  return h("div", { class: `xcard s-${B.style}` },
    artEl(artFor(B)),
    h("p", { class: "xcard-head" }, B.heading),
    t ? h("p", { class: "xcard-to" }, `${t}에게`) : null,
    h("p", { class: "xcard-msg" }, m || "여기에 메시지가 들어가요."),
    f ? h("p", { class: "xcard-from" }, `${f} 보냄`) : null);
}
E.card = () => {
  const m = hp().get("m"), o = m && unpack(m);
  if (o && typeof o.m === "string") {
    track(B.id + "-from-link");
    return cardOpen({ t: cleanName(o.t), f: cleanName(o.f), m: String(o.m).slice(0, 300) });
  }
  cardEdit({});
};
function cardEdit(init) {
  const to = h("input", { type: "text", maxlength: "12", value: init.t || "", placeholder: "예: 엄마" });
  const from = h("input", { type: "text", maxlength: "12", value: init.f || store.get("name", ""), placeholder: "예: 막내" });
  const msg = h("textarea", { maxlength: "300", rows: "5", placeholder: "하고 싶은 말을 써 주세요" });
  const preview = h("div", { class: "preview" });
  const hintsRow = h("div", { class: "hints" }, h("span", null, "예시 문구"), B.hints.map(x => btn(x, () => { msg.value = x; upd(); }, "hint")));
  dragScroll(hintsRow);
  const upd = () => preview.replaceChildren(cardEl({ t: cleanName(to.value), f: cleanName(from.value), m: msg.value.trim() }));
  [to, from, msg].forEach(el => el.addEventListener("input", upd));
  upd();
  screen(
    lead("링크를 받은 사람만 카드를 열 수 있어요. 메시지는 링크 안에만 담기고 어디에도 저장되지 않아요."),
    h("label", { class: "field" }, h("span", null, "받는 사람"), to),
    h("label", { class: "field" }, h("span", null, "보내는 사람"), from),
    h("label", { class: "field" }, h("span", null, "메시지 (300자까지)"), msg),
    hintsRow,
    preview,
    row(btn("카드 링크 만들기", () => {
      const m = msg.value.trim();
      if (!m) { toast("메시지를 먼저 써 주세요."); msg.focus(); return; }
      store.set("name", cleanName(from.value));
      track(B.id + "-made");
      shareLink(linkWith({ m: pack({ t: cleanName(to.value), f: cleanName(from.value), m }) }), `${cleanName(to.value) || "당신"}에게 크리스마스 카드가 왔어요`, B.id + "-share");
    })));
}
function cardOpen(o) {
  const env = btn("", () => {
    screen(cardEl(o), row(
      btn("답장 카드 쓰기", () => { clearHash(); cardEdit({ t: o.f, f: o.t }); }),
      btn("이미지로 저장", () => saveImage(B, { who: o.t ? `${o.t}에게` : "", big: B.heading, sub: `${o.m}${o.f ? `\n\n${o.f} 보냄` : ""}`, art: artFor(B) }), "btn ghost")));
  }, `envelope s-${B.style}`);
  env.append(h("b", null, `${o.t || "당신"}에게 카드가 왔어요`), h("span", null, "눌러서 열어 보세요"));
  screen(env);
}

/* 디데이 */
E.dday = () => {
  const box = h("div", { class: "count", "aria-live": "off" }), note = lead("");
  const tips = ["캐롤 플레이리스트 만들기", "카드 보낼 사람 정하기", "트리 꺼내기", "케이크 예약하기", "선물 리스트 쓰기", "크리스마스 영화 고르기", "연말 약속 잡기"];
  const cell = (v, u) => h("div", null, h("b", null, String(v).padStart(2, "0")), h("span", null, u));
  const tick = () => {
    const now = new Date(), d = daysToXmas(now);
    if (d === 0) { box.replaceChildren(h("b", { class: "today" }, "오늘이 크리스마스!")); note.textContent = "메리 크리스마스! 좋은 하루 보내세요."; return; }
    let y = now.getFullYear(); if (new Date(y, 11, 25) < now) y++;
    const ms = new Date(y, 11, 25) - now;
    box.replaceChildren(cell(Math.floor(ms / 864e5), "일"), cell(Math.floor(ms / 36e5) % 24, "시간"), cell(Math.floor(ms / 6e4) % 60, "분"), cell(Math.floor(ms / 1e3) % 60, "초"));
    note.textContent = d === 1 ? "내일이 크리스마스예요. 오늘은 이브!" : `D-${d}. 오늘 할 일: ${tips[d % tips.length]}`;
  };
  tick();
  setInterval(tick, 1000);
  screen(artEl(daysToXmas() === 0 ? "santa" : daysToXmas() <= 1 ? "gift" : "snowman"), box, note, row(btn("디데이 링크 보내기", () => shareLink(location.href.split("#")[0], `크리스마스까지 D-${daysToXmas()}`, B.id + "-share"))));
};

/* 다른 상자 */
function others() {
  const op = openedSet();
  const pool = BOX.filter(x => x !== B);
  const fresh = shuffle(pool.filter(x => !op.has(x.id)));
  const pick = fresh.concat(shuffle(pool.filter(x => op.has(x.id)))).slice(0, 4);
  return h("section", { class: "others" },
    h("h2", null, "다른 상자도 열어 보세요"),
    h("div", { class: "doors small" }, pick.map(x => door(x, op.has(x.id)))),
    h("a", { class: "all-link", href: "./" }, `상자 ${BOX.length}개 전부 보기`));
}

if (!B) {
  initStats("/play/unknown");
  app.append(h("article", { class: "sheet" }, h("div", { class: "sheet-body" },
    h("h1", null, "이 상자는 찾을 수 없어요"),
    lead("주소가 잘렸거나 바뀌었을 수 있어요. 목록에서 다시 골라 주세요."),
    row(h("a", { class: "btn", href: "./" }, "상자 목록으로")))));
} else {
  document.title = `${B.title} | ${SITE}`;
  $("#bar-no").textContent = `${B.num}번 상자`;
  document.body.dataset.kind = B.kind;
  initStats("/play/" + B.id);
  markOpened(B.id);
  body = h("div", { class: "sheet-body" });
  app.append(
    h("article", { class: "sheet paper" },
      h("header", { class: "sheet-head" },
        h("p", { class: "sheet-kind" }, KINDS[B.kind].label),
        h("h1", null, B.title),
        h("p", { class: "sheet-sub" }, B.sub)),
      body),
    others());
  E[B.kind]();
}
