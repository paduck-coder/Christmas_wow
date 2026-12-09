"use strict";
// 결과 스티커 그림 30종. 모두 120×120, 남색 테두리 + 밝은 채색.
// 결과 글자에서 낱말을 찾아 그림을 고르고, 없으면 상자나 종류의 기본 그림을 써요.

const PEN = "#17193B";
const C = { red: "#E5484D", green: "#2FAE6A", dgreen: "#1E7A4C", yel: "#FFC93C", wht: "#fff", skin: "#FFD9BF", brn: "#B5703A", lbrn: "#D9955B", tan: "#E8C39E", pink: "#FF9FB8", blue: "#A9D4FF", navy: "#26306B", gray: "#C9CCD8", org: "#FF8A3D", pur: "#B9A4FF" };
// 여러 도형을 한 덩어리로: 바깥 테두리만 남고 안쪽 겹친 선은 가려져요.
const U = (shapes, fill) => `<g fill="${PEN}" stroke="${PEN}" stroke-width="8">${shapes}</g><g fill="${fill}" stroke="none">${shapes}</g>`;
const eyes = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="3.4" fill="${PEN}" stroke="none"/><circle cx="${x2}" cy="${y}" r="3.4" fill="${PEN}" stroke="none"/>`;
const cheeks = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="5" ry="3.2" fill="${C.pink}" stroke="none"/><ellipse cx="${x2}" cy="${y}" rx="5" ry="3.2" fill="${C.pink}" stroke="none"/>`;
const smile = (x, y, w = 5) => `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none"/>`;
const face = (x1, x2, y) => eyes(x1, x2, y) + cheeks(x1 - 6, x2 + 6, y + 8) + smile((x1 + x2) / 2, y + 5);
const dbl = (d, color, w = 5) => `<path d="${d}" fill="none" stroke="${PEN}" stroke-width="${w + 6}"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;

const ART = {
  santa: `<circle cx="60" cy="64" r="24" fill="${C.skin}"/>
    <path d="M34 66 Q34 104 60 106 Q86 104 86 66 Q74 80 60 78 Q46 80 34 66Z" fill="${C.wht}"/>
    <path d="M47 77 Q54 70 60 75 Q66 70 73 77 Q66 83 60 79 Q54 83 47 77Z" fill="${C.wht}"/>
    <path d="M32 52 Q38 20 68 13 Q86 10 90 24 L88 52Z" fill="${C.red}"/>
    <rect x="28" y="46" width="64" height="14" rx="7" fill="${C.wht}"/>
    <circle cx="90" cy="22" r="8" fill="${C.wht}"/>${eyes(51, 69, 66)}<circle cx="60" cy="72" r="4" fill="${C.pink}"/>`,
  reindeer: `${dbl("M44 46 L34 22 M37 30 L24 26 M38 34 L44 20", C.lbrn)}${dbl("M76 46 L86 22 M83 30 L96 26 M82 34 L76 20", C.lbrn)}
    <ellipse cx="30" cy="56" rx="12" ry="6" transform="rotate(-25 30 56)" fill="${C.brn}"/><ellipse cx="90" cy="56" rx="12" ry="6" transform="rotate(25 90 56)" fill="${C.brn}"/>
    <ellipse cx="60" cy="70" rx="27" ry="30" fill="${C.brn}"/><ellipse cx="60" cy="88" rx="17" ry="12" fill="${C.tan}"/>
    ${eyes(50, 70, 64)}<circle cx="60" cy="82" r="8" fill="${C.red}"/><circle cx="57" cy="79" r="2.5" fill="#fff" stroke="none"/>${smile(60, 93, 4)}`,
  snowman: `${dbl("M36 84 L16 70 M22 74 L16 80", C.brn, 4)}${dbl("M84 84 L104 70 M98 74 L104 80", C.brn, 4)}
    <circle cx="60" cy="88" r="25" fill="${C.wht}"/><circle cx="60" cy="50" r="19" fill="${C.wht}"/>
    <path d="M42 64 Q60 74 78 64 L80 72 Q60 82 40 72Z" fill="${C.red}"/><path d="M70 70 L76 90 L66 90Z" fill="${C.red}"/>
    <rect x="38" y="30" width="44" height="7" rx="3" fill="${C.navy}"/><rect x="46" y="10" width="28" height="22" rx="3" fill="${C.navy}"/><rect x="46" y="24" width="28" height="6" fill="${C.red}" stroke="none"/>
    ${eyes(53, 67, 48)}<path d="M60 53 L74 57 L60 59Z" fill="${C.org}"/><circle cx="60" cy="88" r="3" fill="${PEN}" stroke="none"/><circle cx="60" cy="99" r="3" fill="${PEN}" stroke="none"/>`,
  tree: `<rect x="51" y="94" width="18" height="16" rx="3" fill="${C.brn}"/>
    <path d="M60 50 L98 96 L22 96Z" fill="${C.green}"/><path d="M60 32 L88 70 L32 70Z" fill="${C.green}"/><path d="M60 18 L80 48 L40 48Z" fill="${C.green}"/>
    <path d="M60 4 L64 13 L74 13 L66 19 L69 29 L60 23 L51 29 L54 19 L46 13 L56 13Z" fill="${C.yel}"/>
    <circle cx="40" cy="88" r="5" fill="${C.red}"/><circle cx="82" cy="86" r="5" fill="${C.yel}"/><circle cx="72" cy="62" r="4.5" fill="${C.blue}"/><circle cx="46" cy="62" r="4.5" fill="${C.yel}"/>
    ${face(53, 67, 78)}`,
  star: `<path d="M60 14 L71.8 45.8 L103.7 47.8 L79 68.2 L87 99.2 L60 82 L33 99.2 L41 68.2 L16.3 47.8 L48.2 45.8Z" fill="${C.yel}"/>
    ${face(52, 68, 60)}<path d="M98 18 L101 25 L108 28 L101 31 L98 38 L95 31 L88 28 L95 25Z" fill="${C.wht}" stroke-width="3"/>`,
  bell: `<path d="M32 84 Q32 46 60 34 Q88 46 88 84 L96 94 L24 94Z" fill="${C.yel}"/><circle cx="60" cy="100" r="7" fill="${C.org}"/>
    <path d="M60 30 Q44 14 38 26 Q36 36 60 30Z" fill="${C.red}"/><path d="M60 30 Q76 14 82 26 Q84 36 60 30Z" fill="${C.red}"/><circle cx="60" cy="30" r="6" fill="${C.red}"/>
    <path d="M44 54 Q48 46 54 44" fill="none" stroke="#fff" stroke-width="4"/>${face(52, 68, 68)}`,
  stocking: `<path d="M42 26 L80 26 L80 66 Q80 78 70 86 L52 102 Q40 112 30 100 Q24 90 34 82 L42 74Z" fill="${C.red}"/>
    <path d="M30 100 Q24 90 34 82 L40 88 Q36 96 42 104Z" fill="${C.wht}" stroke-width="3"/>
    <rect x="36" y="12" width="50" height="20" rx="8" fill="${C.wht}"/><path d="M56 44 L59 52 L67 52 L61 57 L63 65 L56 60 L49 65 L51 57 L45 52 L53 52Z" fill="${C.yel}" stroke-width="3"/>
    <path d="M86 18 Q100 10 98 30" fill="none"/>`,
  candycane: `<path d="M72 106 L72 40 Q72 18 54 18 Q36 18 36 36" fill="none" stroke="${PEN}" stroke-width="24"/>
    <path d="M72 106 L72 40 Q72 18 54 18 Q36 18 36 36" fill="none" stroke="#fff" stroke-width="15"/>
    <path d="M72 106 L72 40 Q72 18 54 18 Q36 18 36 36" fill="none" stroke="${C.red}" stroke-width="15" stroke-dasharray="9 9" stroke-linecap="butt"/>
    <path d="M30 84 L40 80 L44 70 L48 80 L58 84 L48 88 L44 98 L40 88Z" fill="${C.green}" stroke-width="3"/>`,
  gingerbread: `${U('<circle cx="60" cy="30" r="17"/><rect x="40" y="44" width="40" height="40" rx="14"/><rect x="20" y="48" width="30" height="15" rx="7.5"/><rect x="70" y="48" width="30" height="15" rx="7.5"/><rect x="41" y="74" width="17" height="34" rx="8.5"/><rect x="62" y="74" width="17" height="34" rx="8.5"/>', "#C98B4F")}
    <path d="M24 52 Q27 56 24 60 M96 52 Q93 56 96 60 M45 102 Q50 98 54 102 M66 102 Q70 98 75 102" fill="none" stroke="#fff" stroke-width="3"/>
    <circle cx="60" cy="56" r="4" fill="${C.red}" stroke-width="2.5"/><circle cx="60" cy="68" r="4" fill="${C.green}" stroke-width="2.5"/>
    ${eyes(53, 67, 28)}<path d="M53 35 Q60 41 67 35" fill="none" stroke="#fff" stroke-width="3"/>`,
  cake: `<ellipse cx="60" cy="104" rx="46" ry="8" fill="${C.gray}"/><rect x="22" y="64" width="76" height="38" rx="8" fill="#FFE2B8"/>
    <path d="M22 72 Q22 62 32 62 L88 62 Q98 62 98 72 Q92 80 86 72 Q80 82 72 72 Q64 80 58 72 Q50 82 44 72 Q36 80 30 72 Q26 78 22 72Z" fill="${C.wht}"/>
    <rect x="36" y="38" width="48" height="26" rx="7" fill="#FFB8CF"/><path d="M36 46 Q48 52 60 46 Q72 52 84 46" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M60 36 Q48 26 54 18 Q60 14 60 22 Q60 14 66 18 Q72 26 60 36Z" fill="${C.red}"/><path d="M56 16 L60 10 L64 16" fill="${C.green}" stroke-width="3"/>
    ${face(52, 68, 82)}`,
  mug: `<path d="M80 54 Q104 54 104 72 Q104 90 80 90" fill="none" stroke="${PEN}" stroke-width="16"/><path d="M80 54 Q104 54 104 72 Q104 90 80 90" fill="none" stroke="${C.red}" stroke-width="7"/>
    <rect x="24" y="42" width="62" height="64" rx="14" fill="${C.red}"/><ellipse cx="55" cy="44" rx="27" ry="7" fill="#8A4B23"/>
    <rect x="44" y="34" width="11" height="11" rx="3" fill="#fff" stroke-width="3" transform="rotate(-12 49 40)"/><rect x="58" y="32" width="11" height="11" rx="3" fill="#fff" stroke-width="3" transform="rotate(14 63 37)"/>
    <path d="M44 24 Q38 18 44 12 M60 22 Q54 14 60 6 M74 24 Q68 18 74 12" fill="none" stroke-width="3.5"/>
    <path d="M30 92 Q55 98 80 92" fill="none" stroke="#fff" stroke-width="4"/>${face(46, 64, 66)}`,
  mitten: `${U('<path d="M38 100 L38 50 Q38 24 62 24 Q86 24 86 50 L86 100Z"/><ellipse cx="32" cy="64" rx="11" ry="18" transform="rotate(-25 32 64)"/>', C.blue)}
    <rect x="32" y="90" width="60" height="20" rx="8" fill="${C.wht}"/>
    <path d="M62 40 L62 64 M52 46 L72 58 M72 46 L52 58" fill="none" stroke="#fff" stroke-width="4"/>${smile(62, 74, 6)}`,
  snowflake: `${dbl("M60 10 L60 110 M17 35 L103 85 M17 85 L103 35", "#fff", 7)}${dbl("M50 18 L60 28 L70 18 M50 102 L60 92 L70 102 M18 48 L30 46 L26 34 M102 48 L90 46 L94 34 M18 72 L30 74 L26 86 M102 72 L90 74 L94 86", "#fff", 5)}
    <circle cx="60" cy="60" r="20" fill="${C.blue}"/>${face(53, 67, 57)}`,
  ornament: `<rect x="50" y="20" width="20" height="14" rx="3" fill="${C.gray}"/><path d="M54 20 Q60 6 66 20" fill="none"/>
    <circle cx="60" cy="70" r="38" fill="${C.red}"/><path d="M24 62 Q42 70 60 62 Q78 54 96 62 L97 76 Q78 68 60 76 Q42 84 23 76Z" fill="${C.wht}" stroke-width="3"/>
    <path d="M38 50 Q42 40 52 38" fill="none" stroke="#fff" stroke-width="5"/>${eyes(50, 70, 90)}${smile(60, 95)}`,
  sleigh: `<rect x="30" y="34" width="24" height="24" rx="3" fill="${C.green}"/><rect x="56" y="26" width="26" height="32" rx="3" fill="${C.yel}"/>
    <path d="M42 34 L42 58 M30 46 L54 46 M69 26 L69 58" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M14 58 L94 58 Q104 58 104 48 L104 38 L112 38 L112 58 Q110 82 88 82 L28 82 Q14 82 14 68Z" fill="${C.red}"/>
    <path d="M36 82 L36 96 M84 82 L84 96" fill="none" stroke-width="5"/>${dbl("M12 98 L96 98 Q110 98 110 86", C.yel, 5)}
    <path d="M24 68 Q60 74 96 68" fill="none" stroke="#fff" stroke-width="4"/>`,
  penguin: `<ellipse cx="38" cy="106" rx="11" ry="6" fill="${C.org}"/><ellipse cx="82" cy="106" rx="11" ry="6" fill="${C.org}"/>
    ${U('<ellipse cx="60" cy="66" rx="32" ry="40"/><ellipse cx="26" cy="72" rx="8" ry="20" transform="rotate(20 26 72)"/><ellipse cx="94" cy="72" rx="8" ry="20" transform="rotate(-20 94 72)"/>', C.navy)}
    <ellipse cx="60" cy="74" rx="22" ry="29" fill="${C.wht}" stroke="none"/><ellipse cx="60" cy="48" rx="20" ry="15" fill="${C.wht}" stroke="none"/>
    <path d="M36 62 Q60 72 84 62 L84 70 Q60 80 36 70Z" fill="${C.red}"/>${eyes(52, 68, 44)}${cheeks(46, 74, 52)}<path d="M54 50 L66 50 L60 58Z" fill="${C.org}" stroke-width="3"/>`,
  bear: `${U('<circle cx="60" cy="62" r="34"/><circle cx="31" cy="34" r="12"/><circle cx="89" cy="34" r="12"/>', C.brn)}
    <circle cx="31" cy="34" r="5.5" fill="${C.lbrn}" stroke="none"/><circle cx="89" cy="34" r="5.5" fill="${C.lbrn}" stroke="none"/>
    <ellipse cx="60" cy="74" rx="15" ry="11" fill="${C.tan}"/><ellipse cx="60" cy="69" rx="5" ry="3.5" fill="${PEN}" stroke="none"/>${smile(60, 76, 4)}
    ${eyes(47, 73, 58)}${cheeks(40, 80, 68)}<circle cx="92" cy="96" r="14" fill="${C.org}"/><path d="M92 82 Q98 76 102 80" fill="${C.green}" stroke-width="3"/>`,
  cat: `${U('<ellipse cx="60" cy="68" rx="36" ry="30"/><path d="M28 54 L28 22 L52 40Z"/><path d="M92 54 L92 22 L68 40Z"/>', "#FFB074")}
    <path d="M33 46 L33 32 L44 41Z M87 46 L87 32 L76 41Z" fill="${C.pink}" stroke="none"/><path d="M56 46 L60 54 L64 46 M44 40 L46 50 M76 40 L74 50" fill="none" stroke="#E07B2E" stroke-width="4"/>
    ${eyes(47, 73, 66)}${cheeks(40, 80, 76)}<path d="M56 72 L64 72 L60 76Z" fill="${C.pink}" stroke-width="2.5"/><path d="M52 80 Q56 84 60 79 Q64 84 68 80" fill="none" stroke-width="3"/>
    <path d="M20 70 L36 72 M20 80 L36 78 M100 70 L84 72 M100 80 L84 78" fill="none" stroke-width="2.5"/>`,
  squirrel: `<path d="M64 104 Q110 100 106 60 Q102 22 72 28 Q94 46 86 66 Q80 86 62 90Z" fill="${C.lbrn}"/><path d="M90 48 Q96 62 90 76" fill="none" stroke="#fff" stroke-width="4"/>
    ${U('<ellipse cx="50" cy="80" rx="22" ry="26"/><circle cx="44" cy="48" r="19"/><path d="M34 36 L32 18 L46 30Z"/>', "#C98B4F")}
    <ellipse cx="50" cy="86" rx="12" ry="15" fill="${C.tan}" stroke="none"/>${eyes(38, 52, 46)}${cheeks(33, 57, 54)}<circle cx="45" cy="54" r="2.5" fill="${PEN}" stroke="none"/>
    <ellipse cx="54" cy="76" rx="9" ry="11" fill="${C.brn}" stroke-width="3"/><path d="M45 70 Q54 62 63 70" fill="#8A4B23" stroke-width="3"/>`,
  fox: `<path d="M18 30 L44 48 L76 48 L102 30 L94 66 Q82 98 60 100 Q38 98 26 66Z" fill="${C.org}"/>
    <path d="M26 66 Q44 72 60 100 Q38 98 26 66Z M94 66 Q76 72 60 100 Q82 98 94 66Z" fill="#fff" stroke-width="3"/><path d="M26 38 L40 47 L30 54Z M94 38 L80 47 L90 54Z" fill="${C.navy}" stroke="none"/>
    ${eyes(48, 72, 66)}<circle cx="60" cy="92" r="5" fill="${PEN}" stroke="none"/>${cheeks(42, 78, 76)}`,
  elf: `<path d="M34 66 L18 54 L36 78Z M86 66 L102 54 L84 78Z" fill="${C.skin}"/><circle cx="60" cy="72" r="26" fill="${C.skin}"/>
    <path d="M32 58 Q40 20 96 14 Q80 30 88 58Z" fill="${C.green}"/><path d="M30 52 L36 60 L42 52 L48 60 L54 52 L60 60 L66 52 L72 60 L78 52 L84 60 L90 52 L90 62 L30 62Z" fill="${C.red}" stroke-width="3"/>
    <circle cx="96" cy="14" r="7" fill="${C.yel}"/>${face(51, 69, 74)}`,
  gift: `<rect x="22" y="52" width="76" height="54" rx="6" fill="${C.red}"/><rect x="16" y="38" width="88" height="20" rx="6" fill="${C.red}"/>
    <rect x="53" y="38" width="14" height="68" fill="${C.yel}"/>
    <path d="M60 36 Q36 12 30 28 Q28 42 60 36Z" fill="${C.yel}"/><path d="M60 36 Q84 12 90 28 Q92 42 60 36Z" fill="${C.yel}"/><circle cx="60" cy="36" r="7" fill="${C.yel}"/>
    ${eyes(38, 82, 78)}${smile(38, 85, 4)}`,
  envelope: `<rect x="16" y="32" width="88" height="62" rx="8" fill="#fff"/><path d="M18 38 L60 70 L102 38" fill="none"/>
    <path d="M18 92 L48 62 M102 92 L72 62" fill="none" stroke-width="3"/>
    <path d="M60 86 C46 76 44 66 50 62 C55 58 59 62 60 66 C61 62 65 58 70 62 C76 66 74 76 60 86Z" fill="${C.red}" stroke-width="3"/>
    <rect x="80" y="40" width="16" height="16" rx="2" fill="${C.green}" stroke-width="3"/>`,
  heart: `<path d="M60 102 C18 76 12 50 24 36 C36 22 56 26 60 42 C64 26 84 22 96 36 C108 50 102 76 60 102Z" fill="${C.red}"/>
    <path d="M30 46 Q32 36 42 34" fill="none" stroke="#fff" stroke-width="5"/>${face(50, 70, 58)}
    <path d="M98 14 L101 21 L108 24 L101 27 L98 34 L95 27 L88 24 L95 21Z" fill="${C.yel}" stroke-width="3"/>`,
  music: `<path d="M50 30 L96 20 L96 36 L50 46Z" fill="${PEN}"/><path d="M50 32 L50 90 M96 22 L96 80" fill="none" stroke-width="5"/>
    <ellipse cx="38" cy="92" rx="15" ry="11" transform="rotate(-20 38 92)" fill="${C.red}"/><ellipse cx="84" cy="82" rx="15" ry="11" transform="rotate(-20 84 82)" fill="${C.green}"/>
    ${eyes(33, 43, 90)}${eyes(79, 89, 80)}<path d="M16 30 L19 37 L26 40 L19 43 L16 50 L13 43 L6 40 L13 37Z" fill="${C.yel}" stroke-width="3"/>`,
  film: `<circle cx="38" cy="36" r="13" fill="#FFF6D6"/><circle cx="56" cy="26" r="14" fill="#FFF6D6"/><circle cx="76" cy="30" r="14" fill="#FFF6D6"/><circle cx="88" cy="42" r="11" fill="#FFF6D6"/><circle cx="30" cy="46" r="10" fill="#FFF6D6"/>
    <path d="M26 48 L94 48 L84 108 L36 108Z" fill="#fff"/><path d="M38 48 L44 108 M60 48 L60 108 M82 48 L76 108" fill="none" stroke="${C.red}" stroke-width="9"/>
    <path d="M26 48 L94 48 L84 108 L36 108Z" fill="none"/><rect x="40" y="62" width="40" height="22" rx="4" fill="#fff" stroke-width="3"/>${face(52, 68, 70)}`,
  trophy: `<path d="M38 30 Q16 30 18 46 Q20 60 40 62 M82 30 Q104 30 102 46 Q100 60 80 62" fill="none" stroke-width="5"/>
    <path d="M34 22 L86 22 L86 48 Q86 76 60 78 Q34 76 34 48Z" fill="${C.yel}"/><rect x="52" y="76" width="16" height="14" fill="${C.yel}"/>
    <rect x="34" y="90" width="52" height="16" rx="4" fill="${C.brn}"/><path d="M60 34 L63.5 42 L72 42 L65 47 L68 55 L60 50 L52 55 L55 47 L48 42 L56.5 42Z" fill="#fff" stroke-width="3"/>
    ${eyes(52, 68, 62)}`,
  chicken: `<ellipse cx="60" cy="92" rx="50" ry="16" fill="#fff"/><ellipse cx="60" cy="90" rx="36" ry="9" fill="none" stroke-width="2.5"/>
    <path d="M70 66 L96 40" fill="none" stroke="${PEN}" stroke-width="14"/><path d="M70 66 L96 40" fill="none" stroke="#fff" stroke-width="7"/>
    <circle cx="98" cy="34" r="7" fill="#fff"/><circle cx="104" cy="42" r="7" fill="#fff"/>
    <ellipse cx="54" cy="70" rx="30" ry="22" transform="rotate(-30 54 70)" fill="${C.lbrn}"/><path d="M36 64 Q40 56 48 54" fill="none" stroke="#fff" stroke-width="4"/>
    ${face(46, 62, 70)}<path d="M22 30 Q16 22 22 14 M36 26 Q30 18 36 10" fill="none" stroke-width="3"/>`,
  house: `<rect x="78" y="22" width="14" height="28" fill="${C.brn}"/><path d="M84 18 Q78 10 86 6 Q94 2 90 -4" fill="none" stroke-width="3"/>
    <rect x="26" y="56" width="68" height="52" fill="#FFC59C"/><path d="M14 62 L60 22 L106 62Z" fill="${C.red}"/>
    <path d="M24 54 L60 24 L96 54 Q88 58 84 52 Q78 60 70 52 Q64 60 56 52 Q50 60 44 52 Q38 60 32 52 Q28 58 24 54Z" fill="#fff" stroke-width="3"/>
    <rect x="34" y="70" width="22" height="20" rx="2" fill="${C.yel}"/><path d="M45 70 L45 90 M34 80 L56 80" fill="none" stroke-width="3"/>
    <rect x="64" y="72" width="20" height="36" rx="3" fill="${C.green}"/><circle cx="79" cy="92" r="2" fill="${PEN}" stroke="none"/>`,
  party: `<path d="M60 12 L88 100 L32 100Z" fill="${C.pur}"/><path d="M52 38 L69 38 M45 60 L76 60 M38 82 L83 82" fill="none" stroke="${C.yel}" stroke-width="7"/>
    <path d="M60 12 L88 100 L32 100Z" fill="none"/><circle cx="60" cy="12" r="8" fill="${C.red}"/>
    ${face(53, 67, 66)}<rect x="12" y="30" width="8" height="12" rx="2" fill="${C.green}" stroke-width="2.5" transform="rotate(-20 16 36)"/>
    <rect x="98" y="36" width="8" height="12" rx="2" fill="${C.red}" stroke-width="2.5" transform="rotate(25 102 42)"/><circle cx="20" cy="76" r="4" fill="${C.yel}" stroke-width="2.5"/><circle cx="102" cy="78" r="4" fill="${C.blue}" stroke-width="2.5"/>`,
};

// 낱말 → 그림. 위에 있는 규칙이 먼저예요(동물과 인물을 음식보다 먼저 봐요).
const ART_RULES = [
  [/고양이/, "cat"], [/곰/, "bear"], [/다람쥐/, "squirrel"], [/여우/, "fox"], [/펭귄/, "penguin"],
  [/루돌프|순록/, "reindeer"], [/엘프|요정/, "elf"], [/산타|구세군/, "santa"], [/눈사람/, "snowman"],
  [/진저|쿠키/, "gingerbread"], [/썰매|기차|여행|티켓/, "sleigh"], [/트로피|1등|대길|박사/, "trophy"],
  [/캐롤|캐럴|노래|징글|성가|DJ|음악|Song|Snow|Bell|Christmas|Navidad|Tree|Town|You|합창/, "music"],
  [/영화|극장|영화관/, "film"], [/편지|카드|덕담|소원|메시지|우체|글/, "envelope"],
  [/고백|사랑|로맨|설렘|하트|커플|데이트|인연|연인/, "heart"],
  [/케이크|빵|파네토네|슈톨렌|타르트|마카롱|몽블랑|티라미수|와플|츄러스|호떡|디저트|부쉬/, "cake"],
  [/붕어빵|고구마|군밤|호빵|어묵|계란빵|타코야키|떡|치킨|피자|스테이크|파스타|샤브|훠궈|초밥|감바스|족발|라자냐|김치|퐁듀|삼겹살|김밥|타코|요리|메뉴|음식|셰프|칠면조|샐러드|핫바|김말이|감자|만두|핫도그|오븐/, "chicken"],
  [/초코|코코아|라테|유자차|생강차|대추차|쌍화차|음료|뱅쇼|커피|모카|밀크티|에그노그|사이더|아메리카노|카페|바리스타|마켓|에이드|스무디|셰이크/, "mug"],
  [/양말/, "stocking"], [/목도리|장갑|패딩|코트|니트|털모자|스웨터|부츠|귀마개|무스탕|플리스|터틀넥|내의|슬리퍼|레그워머|잠옷/, "mitten"],
  [/지팡이|사탕/, "candycane"], [/별|행운|클로버|반짝/, "star"], [/종소리|종|벨/, "bell"],
  [/구슬|오너먼트|방울|디스코|장식|전구|조명/, "ornament"], [/트리|전나무|솔방울|나무|숲/, "tree"],
  [/선물|포장|상자|공장|공방/, "gift"], [/집|벽난로|이불|오두막|담요|휴식|잠|늦잠/, "house"],
  [/파티|모임|게임|사회자|호스트|번개|벌칙/, "party"], [/눈|겨울|스노|얼음|아이스|북극|스키/, "snowflake"],
];
// 상자마다 늘 같은 그림을 쓰는 곳
const ART_FORCE = {
  "rudolph-nose": "reindeer", "santa-letter": "envelope", "my-sleigh": "sleigh", "sleigh-seat": "sleigh", "talk-card": "envelope",
  "wish-words": "envelope", "my-cookie": "gingerbread", "my-cake": "cake", "my-drink": "mug", "snowman": "snowman", "my-tree": "tree",
  "elf-name": "elf", "reindeer-name": "reindeer", "color-today": "ornament", "my-carol": "music", "my-movie": "film",
  "card-merry": "tree", "card-family": "house", "card-friend": "party", "card-love": "heart", "card-thanks": "star", "card-me": "star", "card-newyear": "party",
  "dday": "snowman", "snowball": "snowflake", "wish-gen": "star", "fairy-power": "elf", "hibernation": null,
};
// 낱말이 안 맞을 때 쓰는 그림
const ART_BOX = { "cup-movie": "film", "movie-today": "film", "bingo-movie": "film", "cup-carol": "music", "carol-today": "music", "cup-trip-kr": "sleigh", "cup-trip-world": "sleigh", "cup-date": "heart", "date-course": "heart", "cup-fashion": "mitten", "cup-mood": "snowflake", "cup-morning": "house", "cup-character": "santa", "luck-2027": "star", "fortune-today": "star", "past-life": "gift", "santa-nick": "santa", "market-shop": "mug" };
const ART_KIND = { test: "gift", cup: "trophy", pick: "gift", quiz: "trophy", bal: "party", gen: "star", bingo: "star", card: "envelope", dday: "snowman" };

function artFor(b, text = "") {
  if (ART_FORCE[b.id]) return ART_FORCE[b.id];
  for (const [re, name] of ART_RULES) if (re.test(text)) return name;
  return ART_BOX[b.id] || ART_KIND[b.kind] || "gift";
}
function artSvg(name) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -6 120 126"><g stroke="${PEN}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${ART[name] || ART.gift}</g></svg>`;
}
// 화면에 붙이는 스티커. 그림 문자열은 이 파일에만 있는 고정값이에요.
function artEl(name) {
  const el = document.createElement("div");
  el.className = "art";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = artSvg(name);
  return el;
}
function artImage(name) {
  return new Promise(res => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(artSvg(name));
  });
}
