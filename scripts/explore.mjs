import { chromium } from 'playwright'
const b = await chromium.launch()
const pg = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage()
const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 120)))
const go = async (u, n) => { await pg.goto('http://127.0.0.1:5175' + u, { waitUntil: 'networkidle' }); await pg.waitForTimeout(800); await pg.screenshot({ path: `shots/${n}.png` }) }
await go('/', 'home')
await go('/login', 'login')
await pg.fill('input[type=tel]', '933333333'); await pg.fill('input[type=password]', 'demo1234')
await pg.click('button[type=submit]'); await pg.waitForTimeout(1500); console.log('after login', pg.url())
await pg.screenshot({ path: 'shots/after-login.png' })
await go('/home-arrendatario', 'home-arrendatario')
await go('/propiedad/1', 'detalle')
console.log('errors', errs)
await b.close()
