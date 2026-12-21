# UBIKHA — Pitch deck

Presentación hecha con [Slidev](https://sli.dev). Todo el deck vive en `slides.md`.

- **Sitio en línea:** https://ubikha-presentacion.onrender.com/
- **Duración total:** 10:00 minutos

## Reparto de exposición

| Expositor | Diapositivas | Tiempo |
|---|---|---|
| Alexander | Portada · 1 Gancho · 2 Solución | 2:45 |
| Roy | 3 Demo · 4 Arquitectura · 5 Monetización · 6 Alianzas | 3:30 |
| Cristian | 7 Viabilidad · 8 Montecarlo · 9 Dashboard | 3:00 |
| Alexander | 10 Uso de fondos e impacto · Cierre | 0:45 |
| | **Total** | **10:00** |

Cada diapositiva tiene su guion en un comentario `<!-- ... -->` al final, con los minutos asignados. Edita el guion y el contenido de **tus** diapositivas.

## Dónde está cada diapositiva en `slides.md`

Las diapositivas se separan con `---`. Líneas aproximadas:

| # | Tema | Línea |
|---|---|---|
| Portada | Portada | 11 |
| 1 | Alquilar en Madre de Dios es adivinar (Gancho) | 25 |
| 2 | Fichas claras y verificadas (Solución) | 48 |
| 3 | Demo en vivo | 70 |
| 4 | Serverless en AWS (Arquitectura) | 87 |
| 5 | Cobramos al arrendador (Monetización) | 109 |
| 6 | Viabilidad a 5 años | 131 |
| 7 | Montecarlo, 10,000 escenarios | 156 |
| 8 | Dashboard | 176 |
| 9 | Escalar ciudades (incluye Alianzas e Impacto) | 186 |
| 10 | Buscamos S/ 37,786 (Uso de fondos y cierre) | 207 |

> **Ojo:** el orden actual del archivo no coincide del todo con el reparto. Las **Alianzas** están dentro de la diapositiva 9 «Escalar ciudades», que va después del Dashboard, y «Viabilidad» es la 6 en el archivo. Hay que acordar el orden final y reordenar `slides.md` en consecuencia.

## Cómo empezar

Requisitos: Node 18 o superior y Git.

```bash
git clone git@github.com:ROY-RVJB/ubikha-presentacion.git
cd ubikha-presentacion
npm install
npm run dev
```

Se abre en http://localhost:3030. Los cambios se ven al guardar.
Si no tienes llave SSH, clona con `https://github.com/ROY-RVJB/ubikha-presentacion.git` y usa un token personal como contraseña.

Atajos útiles en el navegador: `o` vista general de diapositivas, `d` modo oscuro, `/presenter/1` vista de presentador.

## Cómo subir tus cambios

Estamos trabajando directo sobre `main`. Cada push redespliega el sitio solo (1 a 2 minutos).

```bash
git pull --rebase          # SIEMPRE antes de empezar a editar
# ...edita tus diapositivas...
git add -A
git commit -m "Diapositiva 4: ajusto arquitectura"
git pull --rebase          # otra vez, por si alguien subió algo
git push
```

Reglas para no pisarnos:

1. **Edita solo tus diapositivas.** Todos compartimos `slides.md`: si dos tocan las mismas líneas habrá conflicto.
2. Haz commits pequeños y sube seguido.
3. Si hay conflicto en `git pull --rebase`, abre `slides.md`, deja la versión correcta, luego `git add slides.md && git rebase --continue`.
4. Antes de subir, comprueba que compila: `npm run build`. Si falla, Render mantiene la versión anterior en línea.

## Archivos

| Ruta | Qué es |
|---|---|
| `slides.md` | Todas las diapositivas y guiones |
| `style.css` | Estilos globales |
| `components/` | Componentes Vue: `Dashboard.vue`, `Charts.vue`, `model.js` (modelo financiero) |
| `public/` | Archivos estáticos: `demo.webm`, `data.json` |
| `scripts/` | Utilidades para grabar capturas y video (no son parte del deck) |

## Despliegue

Render, tipo Static Site, rama `main`:
- Build: `npm install && npm run build`
- Publish directory: `dist`
- `NODE_VERSION=20`
- Rewrite `/*` → `/index.html`

## Exportar a PDF

```bash
npx playwright install chromium   # solo la primera vez
npm run export
```
