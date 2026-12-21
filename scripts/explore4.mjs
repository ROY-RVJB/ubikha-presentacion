import { chromium } from 'playwright'
const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 720 } }); const pg = await c.newPage(); const base = 'http://127.0.0.1:5175'
pg.on('dialog', d => d.accept())
await pg.goto(base + '/login'); await pg.fill('input[type=tel]', '922222222'); await pg.fill('input[type=password]', 'demo1234'); await pg.click('button[type=submit]'); await pg.waitForTimeout(1500)
console.log('home', pg.url()); await pg.screenshot({ path: 'shots/e_home.png' })
for (const p of ['mis-mensajes', 'crear-anuncio/casa', 'step1', 'step1/capacity', 'step2', 'step2/photos', 'step2/title', 'step2/description', 'step3']) { await pg.goto(base + '/' + p); await pg.waitForTimeout(900); await pg.screenshot({ path: 'shots/e_' + p.replace(/\//g, '_') + '.png' }); console.log(p, '->', pg.url()) }
await b.close()
