import { chromium } from 'playwright'
const b = await chromium.launch(); const pg = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage()
const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 150))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 150)) })
for (let i = 1; i <= 11; i++) { await pg.goto('http://localhost:3030/' + i, { waitUntil: 'networkidle' }); await pg.waitForTimeout(1200); await pg.screenshot({ path: `shots/s${String(i).padStart(2, '0')}.png` }) }
console.log([...new Set(errs)].slice(0, 8)); await b.close()
