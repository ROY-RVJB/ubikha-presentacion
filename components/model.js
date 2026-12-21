// Réplica exacta del modelo del Excel "UBIKHA_Modelo_Financiero_Entregable5" (verificada: VAN base = S/ 51,954).
export const BASE = { pro0: 45, ges0: 12, g: 1, churn: 0.02, cac: 200, price: 1, dest: 8, capex: 1 }
const IR = 0.295, INF = 0.035
export const WACC = 0.4 * 0.11 * (1 - IR) + 0.6 * 0.16
const DEP = [12473.39, 12473.39, 12473.39, 13854.64, 11092.14]
const GROW = [0, 0.7, 0.5, 0.35, 0.25]
const irr = (f) => { let lo = -0.9, hi = 5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; const v = f.reduce((a, x, k) => a + x / (1 + m) ** k, 0); if (v > 0) lo = m; else hi = m } return (lo + hi) / 2 }
export function model(p) {
  const pro = [Math.floor(p.pro0 + 0.5)], ges = [Math.floor(p.ges0 + 0.5)]
  for (let t = 1; t < 5; t++) { const g = GROW[t] * p.g; pro.push(Math.floor(pro[t - 1] * (1 + g) + 0.5)); ges.push(Math.floor(ges[t - 1] * (1 + g) + 0.5)) }
  const ca = 1 - (1 - p.churn) ** 12
  let prev = 0; const ing = [], opex = [], clientes = []
  for (let t = 0; t < 5; t++) {
    const k = (1 + INF) ** t
    const i = (pro[t] * 468 * p.price + ges[t] * 1188 * p.price + (pro[t] + ges[t]) * 15 * p.dest) * k
    const n = pro[t] + ges[t]; const nuevos = Math.max(n - prev * (1 - ca), 0); prev = n
    const fijo = 28800 * k + (t >= 1 ? 7200 * (1 + INF) ** (t - 1) : 0) + (2881.03 + 1330.95 + 1800 + 1800 + 1800) * k + 500 * k
    ing.push(i); opex.push(0.045 * i + nuevos * p.cac + fijo); clientes.push(n)
  }
  const ebit = ing.map((x, t) => x - opex[t] - DEP[t])
  const kt = [...ing.map((x) => 0.08 * x), 0]
  const dkt = [kt[0], ...[1, 2, 3, 4, 5].map((t) => kt[t] - kt[t - 1])]
  const fcl = [-(59604.45 * p.capex + dkt[0])]
  for (let t = 0; t < 5; t++) fcl.push(ebit[t] - Math.max(ebit[t], 0) * IR + DEP[t] - (t === 2 ? 5525 : 0) - dkt[t + 1] + (t === 4 ? 1105 : 0))
  const van = fcl.reduce((a, x, k) => a + x / (1 + WACC) ** k, 0), I0 = -fcl[0]
  const cum = []; fcl.reduce((a, x, k) => (cum[k] = a + x), 0)
  let payback = null; for (let t = 1; t <= 5; t++) if (payback === null && cum[t] >= 0) payback = t - 1 + -cum[t - 1] / fcl[t]
  const arpu = ing[0] / clientes[0], ltv = (arpu * 0.955) / (1 - (1 - p.churn) ** 12)
  return { van, tir: irr(fcl), bc: (van + I0) / I0, payback, fcl, cum, ing, opex, clientes, ltv, ltvcac: ltv / p.cac, ebitda: ing.map((x, t) => x - opex[t]) }
}
