// 図鑑の100種類。20の仲間に、5つの姿がある。index.html と guide.html が使う。
const CANDY = [[185, 167, 255], [255, 143, 200], [255, 154, 107], [255, 217, 59], [111, 240, 176], [95, 211, 255]];
const INK = "#2b0f4a";
const ball = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const pair = f => f(-1) + f(1);
const dark = c => `color-mix(in srgb,${c} 78%,${INK})`;
const around = (n, f) => [...Array(n)].map((_, i) => f(i * 2 * Math.PI / n, i)).join("");
const whisker = () => pair(k => `<path d="M${150 + k * 84} 162l${k * 40}-8M${150 + k * 84} 178l${k * 40} 6" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
const nose = (y, rx, ry, c = INK) => `<ellipse cx="150" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;

// skin は元の色。ey と ex は目の位置、my は口の高さ、wide は口の幅、top は帽子の高さ。
const KIN = [
  { name: "はな", skin: "#ff9a6b", face: "#fffbe8", back: c => around(12, a => ball(150 + 98 * Math.cos(a), 150 + 98 * Math.sin(a), 38, c)), top: 34 },
  { name: "ねこ", skin: "#ffc58a", back: c => pair(k => `<path d="M${150 + k * 92} 104 ${150 + k * 88} 26 ${150 + k * 24} 62Z" fill="${c}" stroke="${c}" stroke-width="16" stroke-linejoin="round"/><path d="M${150 + k * 82} 84 ${150 + k * 80} 42 ${150 + k * 46} 62Z" fill="#ff8fbf"/>`), front: whisker },
  { name: "くま", skin: "#d99a63", back: c => pair(k => ball(150 + k * 76, 74, 40, c) + ball(150 + k * 76, 74, 21, "#ffe6c9")), front: () => `<ellipse cx="150" cy="186" rx="52" ry="40" fill="#fff6e6"/>${nose(162, 13, 9)}`, my: 180 },
  { name: "ひよこ", skin: "#ffe95e", back: c => `<path d="M150 62Q120 30 128 8 146 14 150 34 154 6 172 4 178 30 150 62Z" fill="#ff9b2f"/>` + pair(k => `<ellipse cx="${150 + k * 104}" cy="182" rx="20" ry="36" transform="rotate(${k * -28} ${150 + k * 104} 182)" fill="${dark(c)}"/>`), beak: true },
  { name: "うさぎ", skin: "#ffffff", back: c => pair(k => `<g transform="rotate(${k * 13} ${150 + k * 44} 60)"><ellipse cx="${150 + k * 44}" cy="40" rx="27" ry="66" fill="${c}"/><ellipse cx="${150 + k * 44}" cy="44" rx="12" ry="46" fill="#ff8fbf"/></g>`) },
  { name: "かえる", skin: "#7fd95f", back: c => pair(k => ball(150 + k * 50, 72, 38, c)), ey: 74, ex: 50, wide: 1.8, top: 44 },
  { name: "ぶた", skin: "#ff9fb8", back: c => pair(k => `<path d="M${150 + k * 88} 98 ${150 + k * 104} 40 ${150 + k * 40} 60Z" fill="${dark(c)}" stroke="${dark(c)}" stroke-width="12" stroke-linejoin="round"/>`), front: c => nose(164, 28, 19, dark(c)) + pair(k => ball(150 + k * 10, 164, 5, INK)), my: 190 },
  { name: "いぬ", skin: "#f6dcb8", front: c => pair(k => `<ellipse cx="${150 + k * 98}" cy="136" rx="27" ry="60" transform="rotate(${k * -10} ${150 + k * 98} 136)" fill="${dark(c)}"/>`) + nose(164, 15, 10), my: 180 },
  { name: "パンダ", skin: "#fdfdff", back: () => pair(k => ball(150 + k * 78, 70, 36, "#5b477d")), under: () => pair(k => `<ellipse cx="${150 + k * 40}" cy="144" rx="28" ry="33" transform="rotate(${k * 18} ${150 + k * 40} 144)" fill="#b7a5d8"/>`), front: () => nose(166, 11, 8), my: 180 },
  { name: "ねずみ", skin: "#cfc9e6", back: c => pair(k => ball(150 + k * 88, 66, 52, c) + ball(150 + k * 88, 66, 32, "#ffb3d1")), front: () => whisker() + nose(166, 10, 8, "#ff5f9b"), my: 180 },
  { name: "コアラ", skin: "#b9c3d6", back: c => pair(k => ball(150 + k * 100, 104, 48, c) + ball(150 + k * 100, 108, 27, "#fff")), front: () => nose(164, 17, 25, "#5b477d"), my: 196 },
  { name: "ペンギン", skin: "#6f9dff", front: () => pair(k => ball(150 + k * 34, 146, 54, "#fff")) + `<ellipse cx="150" cy="190" rx="72" ry="50" fill="#fff"/>`, beak: true },
  { name: "たこ", skin: "#ff7f6b", back: c => [-84, -42, 0, 42, 84].map((x, i) => ball(150 + x, 238 - (i % 2) * -6, 27, dark(c))).join(""), spout: true },
  { name: "おばけ", skin: "#f1eaff", head: c => `<path d="M52 146a98 98 0 0 1 196 0v98q-16 24-33 0t-33 0-32 0-33 0-32 0-33 0Z" fill="${c}"/>` },
  { name: "いちご", skin: "#ff6b7d", head: c => `<path d="M150 262C56 214 36 120 76 84 110 58 190 58 224 84 264 120 244 214 150 262Z" fill="${c}"/>` + [[92, 108], [150, 100], [208, 108], [70, 150], [230, 150], [104, 214], [196, 214], [150, 244]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="7" fill="#fff6b8"/>`).join("") + `<path d="M150 88Q110 96 92 62 122 66 128 46 142 60 150 38 158 60 172 46 178 66 208 62 190 96 150 88Z" fill="#4fc46a"/>`, top: 48 },
  { name: "おにぎり", skin: "#ffffff", head: c => `<path d="M150 46Q178 46 194 76L252 196Q266 248 214 250H86Q34 248 48 196L106 76Q122 46 150 46Z" fill="${c}"/><rect x="112" y="212" width="76" height="42" rx="6" fill="#4a3a66"/>`, my: 168, wide: .8, short: .55 },
  { name: "ほし", skin: "#fff08a", head: c => `<path d="M${around(10, (a, i) => `${150 + (i % 2 ? 68 : 118) * Math.sin(a)} ${152 - (i % 2 ? 68 : 118) * Math.cos(a)} `)}Z" fill="${c}" stroke="${c}" stroke-width="34" stroke-linejoin="round"/>`, ex: 32, wide: .85, top: 38, cheek: 54 },
  { name: "くも", skin: "#dcecff", head: c => [[92, 176, 60], [208, 176, 60], [122, 118, 62], [186, 112, 56], [150, 184, 66]].map(([x, y, r]) => ball(x, y, r, c)).join("") },
  { name: "きのこ", skin: "#ff6f6f", head: () => `<rect x="76" y="120" width="148" height="136" rx="54" fill="#fff3dd"/>`, front: c => `<path d="M30 142C30 74 84 40 150 40S270 74 270 142Q150 176 30 142Z" fill="${c}"/>` + [[92, 98, 17], [152, 72, 15], [208, 104, 19], [146, 124, 12]].map(([x, y, r]) => ball(x, y, r, "#fff")).join(""), ey: 184, my: 206, ex: 32, wide: .8, short: .6, top: 40, cheek: 52 },
  { name: "たいよう", skin: "#ffb02e", back: c => around(12, a => `<path d="M0-140 24-92H-24Z" transform="translate(150 150) rotate(${a * 180 / Math.PI})" fill="${dark(c)}" stroke="${dark(c)}" stroke-width="8" stroke-linejoin="round"/>`), top: 40 },
];
// 姿：名前の頭につく言葉、珍しさ（1から3）、色
const LOOKS = [["", 1, null], ["リボンの", 1, "#ffb3d1"], ["めがねの", 2, "#9fe3ff"], ["パーティー", 2, "#a8efb5"], ["王さま", 3, "#ffd23f"]];
const TOTAL = KIN.length * LOOKS.length;
const petName = id => LOOKS[id % 5][0] + KIN[Math.floor(id / 5)].name;
const petRank = id => LOOKS[id % 5][1];

const eyeOf = (x, y, o) => o < .12 ? `<path d="M${x - 15} ${y}q15 12 30 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`
  : `<ellipse cx="${x}" cy="${y}" rx="13" ry="${3 + o * 15}" fill="${INK}"/><circle cx="${x + 4}" cy="${y - o * 7}" r="${o * 5}" fill="#fff"/>`;
const zzz = c => `<g class="z" fill="${c}" font-weight="900" font-family="ui-rounded,Arial Rounded MT Bold,sans-serif"><text x="244" y="52" font-size="46">Z</text><text x="280" y="16" font-size="32">z</text></g>`;
const frameOf = body => `<svg viewBox="0 -40 300 306">${body}</svg>`;

// p は目の覚め具合（0から1）
const petSvg = (id, p = 1, extra = "") => {
  const k = KIN[Math.floor(id / 5)], look = id % 5, c = LOOKS[look][2] || k.skin;
  const o = Math.min(1, Math.max(0, (p - .1) / .65)), w = (12 + p * 20) * (k.wide || 1), d = (5 + p * 38) * (k.short || 1);
  const y = k.ey || 142, ex = k.ex || 38, my = k.my || 176, top = k.top || 54, ch = k.cheek || 66;
  const line = `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`;
  const mouth = k.beak ? `<path d="M124 176Q150 ${158 - p * 6} 176 176Q150 ${182 + d} 124 176Z" fill="#ff8a2b" ${line}/>`
    : k.spout ? `<ellipse cx="150" cy="188" rx="${12 + p * 8}" ry="${8 + p * 12}" fill="#8a2f52" stroke="${dark(c)}" stroke-width="9"/>`
    : `<path d="M${150 - w} ${my}Q150 ${my + d * 1.5} ${150 + w} ${my}Z" fill="#ff4f8b" ${line}/>`;
  const wear = [
    "",
    `<g transform="translate(222 ${top + 18}) rotate(20)"><path d="M0 0-40-24V24ZM0 0 40-24V24Z" fill="#ff4f8b" ${line}/><circle r="11" fill="#ff8fbf" ${line}/></g>`,
    pair(s => `<circle cx="${150 + s * ex}" cy="${y}" r="${Math.min(28, ex - 5)}" fill="#ffffff59" stroke="#d6336c" stroke-width="7"/>`) + `<path d="M${150 - ex + 27} ${y - 4}q${ex - 27}-9 ${2 * ex - 54} 0" fill="none" stroke="#d6336c" stroke-width="7"/>`,
    `<path d="M150 ${top - 88} 108 ${top + 8}Q150 ${top + 22} 192 ${top + 8}Z" fill="#7c5cff" ${line}/><path d="M134 ${top - 50}l40 16M120 ${top - 18}l62 22" stroke="#ffe04a" stroke-width="9"/>${ball(150, top - 88, 13, "#ff4f8b")}`,
    `<path d="M98 ${top + 12}V${top - 46}l26 26 26-38 26 38 26-26v58Q150 ${top + 24} 98 ${top + 12}Z" fill="#fff3a6" ${line}/>${ball(150, top - 4, 8, "#ff4f8b")}${ball(122, top - 2, 6, "#5fd3ff")}${ball(178, top - 2, 6, "#5fd3ff")}`,
  ][look];
  return frameOf(`${k.back?.(c) || ""}${k.head?.(c) || ball(150, 150, 98, k.face || c)}${k.under?.(c) || ""}${k.front?.(c) || ""}${eyeOf(150 - ex, y, o)}${eyeOf(150 + ex, y, o)}
<g fill="#ff6fa6" opacity="${.35 + p * .5}">${pair(s => `<ellipse cx="${150 + s * ch}" cy="${y === 142 ? 172 : my - 2}" rx="${ch < 60 ? 11 : 16}" ry="${ch < 60 ? 8 : 10}"/>`)}</g>${mouth}${wear}${extra}`);
};

// k は卵のひびの進み具合（0から9）。tint は中の珍しさの見え方（1から3）。
const eggSvg = (k, tint = 1, spots = CANDY, extra = "") => {
  const shell = ["#fffbe8", "#a5e8ff", "#ffd23f"][tint - 1], o = Math.max(0, (k - 2) / 7);
  const path = "M150 14C212 14 250 106 250 166 250 226 206 262 150 262S50 226 50 166C50 106 88 14 150 14Z";
  return frameOf(`<path d="${path}" fill="${shell}"/><g>${[[96, 92, 17], [204, 84, 20], [150, 52, 14], [84, 206, 18], [214, 204, 16], [150, 236, 13]].map(([x, y, r], i) => ball(x, y, r, `rgb(${spots[i].join(" ")})`)).join("")}</g>
${eyeOf(116, 156, o)}${eyeOf(184, 156, o)}<g fill="#ff6fa6" opacity=".55"><ellipse cx="88" cy="180" rx="14" ry="9"/><ellipse cx="212" cy="180" rx="14" ry="9"/></g><path d="M138 184q12 ${(6 + k).toFixed(1)} 24 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
<path d="M62 122l22-14 22 24 22-26 22 28 22-28 22 26 22-24 22 14" pathLength="9" stroke-dasharray="${k.toFixed(2)} 9" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="${k ? "round" : "butt"}"/>${extra}`);
};
