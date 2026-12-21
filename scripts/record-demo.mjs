import { chromium } from 'playwright'
import fs from 'node:fs'
// Demo corta: solo flujos principales de INQUILINO y ARRENDADOR (sin administrador).
const base = 'http://127.0.0.1:5175', OUT = 'shots/demo-video'
fs.rmSync(OUT, { recursive: true, force: true })
const b = await chromium.launch()
const c = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: OUT, size: { width: 1280, height: 720 } } })
await c.addInitScript(() => {
  const mk = () => {
    if (document.getElementById('__cur')) return
    const cur = document.createElement('div'); cur.id = '__cur'
    cur.style.cssText = 'position:fixed;z-index:2147483647;width:22px;height:22px;border-radius:50%;background:rgba(255,107,74,.55);border:2px solid #ff6b4a;pointer-events:none;transform:translate(-50%,-50%);left:-50px;top:-50px'
    const cap = document.createElement('div'); cap.id = '__cap'
    cap.style.cssText = 'position:fixed;z-index:2147483647;left:24px;bottom:22px;background:rgba(11,110,79,.95);color:#fff;font:700 20px Manrope,system-ui,sans-serif;padding:10px 22px;border-radius:999px;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.25);display:none;white-space:nowrap'
    document.documentElement.append(cur, cap)
    window.addEventListener('mousemove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px' }, true)
    window.__cap = t => { cap.textContent = t; cap.style.display = t ? 'block' : 'none' }
  }
  document.addEventListener('DOMContentLoaded', mk); if (document.readyState !== 'loading') mk()
})
const pg = await c.newPage(); const t0 = Date.now(); pg.on('dialog', d => d.accept())
const log = m => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', m)
const cap = t => pg.evaluate(t => window.__cap && window.__cap(t), t)
const wait = ms => pg.waitForTimeout(ms)
const moveTo = async loc => { const bb = await loc.boundingBox(); if (bb) await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 18 }) }
const click = async (loc, pre = 250) => { await loc.scrollIntoViewIfNeeded(); await moveTo(loc); await wait(pre); await loc.click() }
const scroll = async (dy, n = 10, gap = 80) => { for (let i = 0; i < n; i++) { await pg.mouse.wheel(0, dy / n); await wait(gap) } }
const next = async (label = 'Siguiente') => { await click(pg.locator('button', { hasText: new RegExp('^' + label + '$') }).first()); await wait(800) }
const login = async (tel, who) => {
  await pg.evaluate(() => localStorage.clear()).catch(() => {})
  await pg.goto(base + '/login'); await wait(400); await cap(who)
  await click(pg.locator('input[type=tel]')); await pg.type('input[type=tel]', tel, { delay: 55 })
  await click(pg.locator('input[type=password]'), 120); await pg.type('input[type=password]', 'demo1234', { delay: 45 })
  await click(pg.locator('button[type=submit]'), 150); await wait(1300)
}
// ── INQUILINO (~28 s)
await pg.goto(base + '/'); await pg.mouse.move(640, 360); await wait(200)
await login('933333333', 'Inquilino · ingresa con su celular'); log('login inquilino')
await cap('Catálogo con fotos y precios de Puerto Maldonado'); await wait(900); await scroll(480); await wait(700); await scroll(-480); await wait(300)
await click(pg.locator('text=Casa amplia frente al río Madre de Dios').first()); await pg.waitForURL(/propiedad/); await wait(900)
await cap('Ficha: fotos, comodidades y reseñas'); await scroll(900, 12); await wait(700); await scroll(-900, 10); await wait(300)
await click(pg.locator('button:has-text("Guardar")')); await wait(700)
await cap('Reserva dentro de la plataforma'); await scroll(650, 8); await wait(300)
await click(pg.locator('button.btn-reserva')); await wait(1800); log('reservado')
await cap('Mis reservas'); await click(pg.getByRole('button', { name: 'Mis reservas' }).first()); await pg.waitForURL(/mis-reservas/); await wait(2200); log('mis reservas')
// ── ARRENDADOR (~40 s)
await login('922222222', 'Arrendador · gestiona y publica sus anuncios'); log('login arrendador')
await pg.goto(base + '/mis-anuncios'); await wait(700); await cap('Panel: anuncios activos y en revisión'); await wait(1700); await scroll(520, 10); await wait(900); await scroll(-520, 8); await wait(300)
await click(pg.locator('button[aria-label="Crear nuevo anuncio"]').first()); await wait(900)
await cap('Publica en 3 pasos'); await click(pg.locator('text=Casa').last()); await wait(1200)
await click(pg.locator('button.btn-comenzar')); await wait(900); await cap('Paso 1 · Describe tu espacio'); await wait(1100); await next()
await click(pg.locator('input[placeholder*="Larco"]')); await pg.type('input[placeholder*="Larco"]', 'Av. León Velarde 510', { delay: 45 })
await click(pg.locator('select').first()); await pg.locator('select').first().selectOption({ index: 1 }); await wait(500); log('ubicacion'); await next()
for (let k = 0; k < 4; k++) { const plus = pg.locator('button', { hasText: /^\+$/ }); for (let j = 0; j < (k === 0 ? 3 : 1); j++) { await click(plus.nth(k), 80); await wait(120) } }
await wait(500); await next(); await cap('Paso 2 · Haz que destaque'); await wait(900); await next()
for (const t of ['Wi-Fi', 'Cocina', 'Televisión']) { await click(pg.locator('button', { hasText: t }).first(), 120); await wait(250) }
await wait(500); await next(); await cap('Paso 2 · Fotos, título y descripción'); await wait(2200)
await pg.goto(base + '/mis-anuncios'); await wait(900); await cap('El anuncio queda en revisión antes de ser visible'); await wait(2600); log('fin')
await cap('')
const v = pg.video(); await c.close(); const path = await v.path(); fs.copyFileSync(path, 'public/demo.webm'); await b.close(); log('guardado')
