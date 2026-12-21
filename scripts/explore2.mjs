import { chromium } from 'playwright'
const b = await chromium.launch()
const login = async (tel) => { const c = await b.newContext({ viewport: { width: 1280, height: 720 } }); const pg = await c.newPage(); await pg.goto('http://127.0.0.1:5175/login'); await pg.fill('input[type=tel]', tel); await pg.fill('input[type=password]', 'demo1234'); await pg.click('button[type=submit]'); await pg.waitForTimeout(1500); return pg }
const base = 'http://127.0.0.1:5175'
let pg = await login('933333333')
await pg.goto(base + '/propiedad/1'); await pg.waitForTimeout(1000); await pg.screenshot({ path: 'shots/detalle-full.png', fullPage: true })
console.log('buttons:', (await pg.locator('button').allInnerTexts()).map(s => s.trim()).filter(Boolean).join(' | '))
await pg.goto(base + '/mis-reservas'); await pg.waitForTimeout(800); await pg.screenshot({ path: 'shots/reservas.png' })
pg = await login('922222222'); console.log('arrendador url', pg.url()); await pg.screenshot({ path: 'shots/arr-home.png' })
await pg.goto(base + '/mis-anuncios'); await pg.waitForTimeout(1000); await pg.screenshot({ path: 'shots/arr-anuncios.png' })
pg = await login('911111111'); console.log('admin url', pg.url()); await pg.screenshot({ path: 'shots/admin-home.png' })
for (const p of ['admin-propiedades', 'admin-reporte', 'admin-estadisticas']) { await pg.goto(base + '/' + p); await pg.waitForTimeout(1000); await pg.screenshot({ path: `shots/${p}.png` }) }
await b.close()
