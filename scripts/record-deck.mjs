import { chromium } from 'playwright'
import fs from 'node:fs'
// Duración por diapositiva (s) — suma 600 s = 10:00 exactos
const FROM = +(process.env.FROM || 1) // diapositiva inicial (para regrabar solo una cola)
const DUR = [15, 55, 45, 70, 40, 50, 85, 65, 85, 45, 45].slice(FROM - 1, +(process.env.TO || 11))
const OUT = 'shots/deck-video'; fs.rmSync(OUT, { recursive: true, force: true })
const b = await chromium.launch()
const c = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: OUT, size: { width: 1280, height: 720 } } })
await c.addInitScript(() => {
  const mk = () => { if (document.getElementById('__cur')) return
    const cur = document.createElement('div'); cur.id = '__cur'
    cur.style.cssText = 'position:fixed;z-index:2147483647;width:22px;height:22px;border-radius:50%;background:rgba(255,107,74,.5);border:2px solid #ff6b4a;pointer-events:none;transform:translate(-50%,-50%);left:-50px;top:-50px'
    document.documentElement.append(cur); window.addEventListener('mousemove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px' }, true) }
  document.addEventListener('DOMContentLoaded', mk); if (document.readyState !== 'loading') mk()
})
const tCtx = Date.now(); const pg = await c.newPage()
await pg.goto('http://localhost:3030/' + FROM, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(1500)
const t0 = Date.now(); const offset = (t0 - tCtx) / 1000
const at = s => pg.waitForTimeout(Math.max(0, t0 + s * 1000 - Date.now()))
const log = m => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', m)
const setv = (id, v) => pg.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })) }, [id, v])
const slide = async (id, from, to, ms = 4000, steps = 20) => { // arrastra el control con el cursor visible
  const el = pg.locator('#' + id); const bb = await el.boundingBox(); const [mn, mx] = [+await el.getAttribute('min'), +await el.getAttribute('max')]
  const x = v => bb.x + 8 + ((v - mn) / (mx - mn)) * (bb.width - 16); const y = bb.y + bb.height / 2
  await pg.mouse.move(x(from), y, { steps: 12 }); await pg.waitForTimeout(400)
  for (let i = 1; i <= steps; i++) { const v = from + (to - from) * i / steps; await pg.mouse.move(x(v), y); await setv(id, v); await pg.waitForTimeout(ms / steps) } }
const clickBtn = async id => { const el = pg.locator('#' + id); const bb = await el.boundingBox(); await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 20 }); await pg.waitForTimeout(350); await el.click() }
const runBoard = async (b0) => {
    await at(b0 + 4); await clickBtn('sc-Pesimista')
    await at(b0 + 16); await clickBtn('sc-Optimista')
    await at(b0 + 28); await clickBtn('sc-Base')
    await at(b0 + 34); await slide('s-g', 1, 0.6, 5000)
    await at(b0 + 48); await slide('s-churn', 0.02, 0.04, 4000)
    await at(b0 + 62); await clickBtn('sc-Base'); await pg.evaluate(() => { document.getElementById('__cur').style.display = 'none'; document.activeElement && document.activeElement.blur() })
  }
let start = 0; const starts = DUR.map((d, i) => (start += i ? DUR[i - 1] : 0))
log('slide ' + FROM)
if (FROM === 4) await pg.evaluate(() => { const v = document.getElementById('demo'); v && (v.currentTime = 0, v.play()) })
if (FROM === 9) { const i = 0; /* acciones del tablero al inicio */ await runBoard(0) }
for (let i = 1; i < DUR.length; i++) {
  await at(starts[i]); await pg.evaluate(() => { document.activeElement && document.activeElement.blur() }); await pg.keyboard.press('ArrowRight'); log('slide ' + (FROM + i)); await pg.waitForTimeout(600)
  if (FROM + i === 4) await pg.evaluate(() => { const v = document.getElementById('demo'); v && (v.currentTime = 0, v.play()) })
  if (FROM + i === 9) await runBoard(starts[i])
}
await at(DUR.reduce((a, b) => a + b, 0)); log('fin')
const v = pg.video(); await c.close(); const p = await v.path(); fs.copyFileSync(p, process.env.TAG ? `shots/deck-${process.env.TAG}.webm` : process.env.FROM ? 'shots/deck-tail.webm' : 'shots/deck-raw.webm'); fs.writeFileSync(process.env.TAG ? `shots/deck-${process.env.TAG}-offset.txt` : process.env.FROM ? 'shots/deck-tail-offset.txt' : 'shots/deck-offset.txt', String(offset)); await b.close(); console.log('offset', offset)
