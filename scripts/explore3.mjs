import { chromium } from 'playwright'
const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 720 } }); const pg = await c.newPage()
const base = 'http://127.0.0.1:5175'; const msgs = []
pg.on('dialog', async d => { msgs.push('DIALOG: ' + d.message()); await d.accept() })
const login = async (tel) => { await pg.evaluate(() => localStorage.clear()).catch(()=>{}); await pg.goto(base + '/login'); await pg.fill('input[type=tel]', tel); await pg.fill('input[type=password]', 'demo1234'); await pg.click('button[type=submit]'); await pg.waitForTimeout(1500) }
await login('933333333')
await pg.goto(base + '/propiedad/1'); await pg.waitForTimeout(800)
await pg.click('text=Reserva'); await pg.waitForTimeout(1500); console.log('after reserva', pg.url(), msgs); await pg.screenshot({ path: 'shots/after-reserva.png' })
await pg.click('text=Guardar').catch(e=>console.log('guardar fail')); await pg.waitForTimeout(500)
await pg.goto(base + '/mis-reservas'); await pg.waitForTimeout(800); await pg.screenshot({ path: 'shots/reservas2.png' })
console.log('report link:', await pg.locator('text=/report/i').count())
await login('922222222'); await pg.goto(base + '/mis-anuncios'); await pg.waitForTimeout(800)
const plus = pg.locator('button').last(); await pg.locator('header button, .mis-anuncios button').count()
console.log('btns', (await pg.locator('button').evaluateAll(bs => bs.map(b => (b.getAttribute('aria-label')||b.title||b.innerText||'').trim()))).join(' | '))
await login('911111111'); for (const p of ['admin-propiedades','admin-usuarios','admin-pagos']) { await pg.goto(base + '/' + p); await pg.waitForTimeout(900); await pg.screenshot({ path: `shots/${p}.png` }) }
console.log(msgs); await b.close()
