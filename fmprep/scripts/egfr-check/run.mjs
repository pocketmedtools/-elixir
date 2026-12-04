import fs from "node:fs";
const m = await import("../../src/lib/egfr.ts");
const cases = JSON.parse(fs.readFileSync(new URL("./cases.json", import.meta.url),"utf8"));
let fails = 0, checks = 0, maxRel = 0, roundMismatch = 0;
const cmp = (name, got, want, c) => {
  checks++;
  const rel = Math.abs(got - want) / Math.abs(want);
  maxRel = Math.max(maxRel, rel);
  if (Math.round(got) !== Math.round(want)) roundMismatch++;
  if (!(rel < 1e-12)) { fails++; if (fails < 10) console.log("FAIL", name, got, want, JSON.stringify(c)); }
};
for (const c of cases) {
  cmp("cr2021", m.ckdEpi2021Cr(c.scr, c.age, c.sex), c.cr, c);
  cmp("crcys2021", m.ckdEpi2021CrCys(c.scr, c.cys, c.age, c.sex), c.crcys, c);
  cmp("cys2012", m.ckdEpi2012Cys(c.cys, c.age, c.sex), c.c12, c);
  cmp("cg", m.cockcroftGault(c.scr, c.age, c.w, c.sex), c.cg, c);
  cmp("schwartz", m.bedsideSchwartz(c.scr, c.h), c.sch, c);
  // µmol/L path gives the same answer
  cmp("units", m.ckdEpi2021Cr(m.toMgDl(c.scr * 88.4, "µmol/L"), c.age, c.sex), c.cr, c);
}
// Published / hand-computed anchors.
const A = [
  ["clinPK test: F 80y Cr0.8", Math.round(m.ckdEpi2021Cr(0.8, 80, "female")), 74],
  ["clinPK test: M 80y Cr0.8", Math.round(m.ckdEpi2021Cr(0.8, 80, "male")), 89],
  ["M 40y Cr1.0 (hand: 97.6)", Math.round(m.ckdEpi2021Cr(1.0, 40, "male")), 98],
  ["F 60y Cr0.7 = 142*1.012*0.9938^60", Math.round(m.ckdEpi2021Cr(0.7, 60, "female")), Math.round(142*1.012*0.9938**60)],
  ["CG M 40y 70kg Cr1", Math.round(m.cockcroftGault(1, 40, 70, "male")*10)/10, 97.2],
  ["Schwartz 120cm Cr0.5", Math.round(m.bedsideSchwartz(0.5, 120)*10)/10, 99.1],
  ["BSA 70kg 170cm", Math.round(m.bsaDuBois(70, 170)*100)/100, 1.81],
  ["mg/mmol 3 -> mg/g", Math.round(m.acrToMgG(3, "mg/mmol")*100)/100, 26.52],
];
for (const [n, g, w] of A) { checks++; if (g !== w) { fails++; console.log("ANCHOR FAIL", n, g, w); } }
// KDIGO category boundaries (on the rounded value).
const G = [[90,"G1"],[89.5,"G1"],[89.4,"G2"],[60,"G2"],[59.4,"G3a"],[45,"G3a"],[44.4,"G3b"],[30,"G3b"],[29.4,"G4"],[15,"G4"],[14.4,"G5"],[3,"G5"],[150,"G1"]];
for (const [x, code] of G) { checks++; if (m.gfrCategory(x).code !== code) { fails++; console.log("G FAIL", x); } }
const Al = [[0,"A1"],[29.9,"A1"],[30,"A2"],[300,"A2"],[300.1,"A3"],[5000,"A3"]];
for (const [x, code] of Al) { checks++; if (m.albCategory(x).code !== code) { fails++; console.log("A FAIL", x); } }
const R = { G1:["low","moderate","high"], G2:["low","moderate","high"], G3a:["moderate","high","very high"], G3b:["high","very high","very high"], G4:["very high","very high","very high"], G5:["very high","very high","very high"] };
for (const g of Object.keys(R)) ["A1","A2","A3"].forEach((a,i)=>{ checks++; if (m.kdigoRisk(g,a)!==R[g][i]) { fails++; console.log("RISK FAIL",g,a);} });
// Continuity at the knots and monotonicity.
for (const sex of ["female","male"]) {
  const k = sex==="female"?0.7:0.9;
  checks++; if (Math.abs(m.ckdEpi2021Cr(k-1e-9,50,sex)-m.ckdEpi2021Cr(k+1e-9,50,sex))>1e-5) { fails++; console.log("knot cr", sex); }
  checks++; if (Math.abs(m.ckdEpi2021CrCys(k,0.8-1e-9,50,sex)-m.ckdEpi2021CrCys(k,0.8+1e-9,50,sex))>1e-5) { fails++; console.log("knot cys", sex); }
  let prev = Infinity; for (let s=0.2; s<15; s+=0.01) { const v=m.ckdEpi2021Cr(s,50,sex); checks++; if (!(v<prev)) { fails++; break; } prev=v; }
  prev = Infinity; for (let a=18; a<=110; a++) { const v=m.ckdEpi2021Cr(1,a,sex); checks++; if (!(v<prev)) { fails++; break; } prev=v; }
}
console.log(`checks ${checks}, failures ${fails}, max relative difference ${maxRel.toExponential(2)}, rounded-value mismatches ${roundMismatch}`);
