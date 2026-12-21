import { chromium } from 'playwright'
const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 720 } }); const pg = await c.newPage(); const base = 'http://127.0.0.1:5175'
pg.on('dialog', d => { console.log('DIALOG', d.message().slice(0, 80)); d.accept() })
await pg.goto(base + '/login'); await pg.fill('input[type=tel]', '922222222'); await pg.fill('input[type=password]', 'demo1234'); await pg.click('button[type=submit]'); await pg.waitForTimeout(1500)
await pg.goto(base + '/mis-anuncios'); await pg.waitForTimeout(900)
await pg.locator('button:has-text("Pausar")').first().click(); await pg.waitForTimeout(1200); await pg.screenshot({ path: 'shots/f_pausar.png' })
console.log('stats', (await pg.locator('.stat-card__value, .stat-card').allInnerTexts()).map(s => s.replace(/\n/g, ' ')).join(' | '))
await pg.goto(base + '/step1/location'); await pg.waitForTimeout(1200); await pg.screenshot({ path: 'shots/f_location.png' })
await pg.goto(base + '/step2/amenities'); await pg.waitForTimeout(800); await pg.locator('text=Wi-Fi').click(); await pg.locator('text=Cocina').click(); await pg.waitForTimeout(500); await pg.screenshot({ path: 'shots/f_amen.png' })
console.log('next btn:', (await pg.locator('button').allInnerTexts()).join(' | '))
await b.close()
