"use strict";
finalize();
initStats("/");

const opened = openedSet();
let kind = "all", query = "";

const d = daysToXmas();
$("#dday").textContent = d === 0 ? "오늘이 크리스마스예요!" : d === 1 ? "내일이 크리스마스, 오늘은 이브예요" : `크리스마스까지 ${d}일 남았어요`;
$("#opened").textContent = opened.size ? `열어 본 상자 ${opened.size}개 / ${BOX.length}개` : `상자 ${BOX.length}개가 기다리고 있어요`;

const filters = $("#filters");
const counts = {};
BOX.forEach(b => { counts[b.kind] = (counts[b.kind] || 0) + 1; });
const chip = (k, label, n) => h("button", {
  type: "button", class: "chip", "aria-pressed": k === kind ? "true" : "false",
  "data-kind": k === "all" ? null : k,
  onclick: e => { kind = k; filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === e.currentTarget ? "true" : "false")); render(); },
}, label, h("small", null, String(n)));
filters.append(chip("all", "전체", BOX.length), ...Object.keys(KINDS).filter(k => counts[k]).map(k => chip(k, KINDS[k].label, counts[k])));

dragScroll(filters);
$("#q").addEventListener("input", e => { query = e.target.value.trim(); render(); });
$("#lucky").addEventListener("click", () => {
  const pool = BOX.filter(b => !opened.has(b.id));
  const b = (pool.length ? pool : BOX)[Math.floor(Math.random() * (pool.length || BOX.length))];
  track("home-lucky");
  location.href = `play.html?id=${encodeURIComponent(b.id)}`;
});

function render() {
  const list = BOX.filter(b => (kind === "all" || b.kind === kind) && (!query || (b.title + b.sub).includes(query)));
  const grid = $("#doors");
  grid.classList.toggle("filtered", kind !== "all" || !!query);
  grid.replaceChildren(...list.map(b => door(b, opened.has(b.id))));
  $("#empty").hidden = list.length > 0;
}
render();
