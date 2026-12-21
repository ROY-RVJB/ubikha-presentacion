---
theme: default
title: UBIKHA — Pitch
canvasWidth: 1280
aspectRatio: 16/9
transition: none
colorSchema: light
fonts: { sans: Manrope }
drawings: { enabled: false }
---

<div class="cover" style="position:absolute;inset:0;padding:70px 90px;display:flex;flex-direction:column;justify-content:center">
<h1>ubikha</h1>
<div class="tag">Decidir dónde vivir en Puerto Maldonado, sin adivinar.</div>
<div style="margin-top:64px;display:flex;gap:46px">
<div style="border-left:3px solid #7fcfb0;padding-left:18px;font-size:26px;line-height:1.25;color:#fff;font-weight:600">Cristian<br><span style="font-weight:400;color:#d8efe5">Achiri Copacondori</span></div>
<div style="border-left:3px solid #7fcfb0;padding-left:18px;font-size:26px;line-height:1.25;color:#fff;font-weight:600">Roy<br><span style="font-weight:400;color:#d8efe5">Ccorimanya Apaza</span></div>
<div style="border-left:3px solid #7fcfb0;padding-left:18px;font-size:26px;line-height:1.25;color:#fff;font-weight:600">Ronald Alexander<br><span style="font-weight:400;color:#d8efe5">Suni Ayma</span></div>
</div>
<div style="margin-top:34px;font-size:19px;line-height:1.55;color:#bfe3d3">Formulación y Evaluación de Proyectos de Información<br>Ingeniería de Sistemas e Informática · UNAMAD</div>
<div style="position:absolute;bottom:50px;font-size:18px;color:#bfe3d3">Alquiler residencial por meses · Madre de Dios → Pucallpa y Tarapoto</div>
</div>

<!--
[0:00–0:15] Buenas. Somos el equipo UBIKHA, de Ingeniería de Sistemas de la UNAMAD. En 10 minutos les mostramos un negocio de software, un MVP funcionando y por qué la cuenta cierra.
-->

---

# Alquilar en Madre de Dios es adivinar

<div class="grid2" style="align-items:stretch;margin-top:8px">
<div style="display:flex;flex-direction:column;justify-content:space-between">
<div>
<div class="big">31.6 %</div>
<div class="mut" style="font-size:20px;margin:6px 0 10px">de las viviendas de Madre de Dios son alquiladas: la proporción más alta del país (Lima 22.9 %, Perú 16.3 %).</div>
<div class="small">Fuente: INEI, Censos Nacionales 2017.</div>
</div>
<div style="background:#e6f2ec;border-radius:16px;padding:22px 26px;font-size:22px;line-height:1.45;color:#1c2b25"><b style="color:#0b6e4f">El cliente que paga es el arrendador:</b> propietarios y administradores sin un canal profesional para publicar, destacar y verificar sus anuncios.</div>
</div>
<div>
<div class="card" style="margin-bottom:12px"><div class="small">Grupo de Facebook</div>“Alquilo cuarto cerca a la UNAMAD, interesados al inbox”</div>
<div class="card" style="margin-bottom:12px"><div class="small">WhatsApp</div>“¿Precio? ¿Sigue disponible? ¿Tiene fotos?”</div>
<div class="card" style="border-color:#ff6b4a"><div class="small">Cartel en la calle</div>“Se alquila · Adelanto de dos meses”</div>
<div style="margin-top:14px"><span class="chip">Sin precio</span><span class="chip">Sin fotos</span><span class="chip">Sin disponibilidad</span><span class="chip red">Estafas con adelantos</span></div>
</div>
</div>

<!--
[0:15–1:10] El mercado existe: Madre de Dios tiene la mayor proporción de viviendas alquiladas del Perú. Pero se alquila por Facebook, WhatsApp y carteles: sin precio, sin fotos, sin saber si sigue disponible, y con estafas de adelanto. Nuestro cliente, el que paga, es el arrendador: no tiene un canal profesional.
-->

---

# Fichas claras y verificadas, en un solo lugar

<table class="cmp">
<thead>
<tr><th></th><th>Facebook / WhatsApp</th><th>Portales nacionales</th><th style="color:#0b6e4f">UBIKHA</th></tr>
</thead>
<tbody>
<tr><td>Precio, zona y fotos en un formato</td><td class="n">—</td><td class="y">●</td><td class="y">●</td></tr>
<tr><td>Anuncios revisados antes de publicarse</td><td class="n">—</td><td class="n">—</td><td class="y">●</td></tr>
<tr><td>Alquiler por meses en Madre de Dios</td><td class="y">●</td><td class="n">—</td><td class="y">●</td></tr>
<tr><td>Funciona con señal débil (app offline-first)</td><td class="n">—</td><td class="n">—</td><td class="y">●</td></tr>
<tr><td>Reportes de usuarios y moderación</td><td class="n">—</td><td class="n">—</td><td class="y">●</td></tr>
</tbody>
</table>
<div style="margin-top:28px;font-size:22px"><span class="chip">Inquilino: busca gratis</span><span class="chip">Arrendador: suscripción</span><span class="chip">Moderación antes de publicar</span></div>

<!--
[1:10–1:55] Frente a Facebook y a los portales nacionales, UBIKHA es el único que combina ficha completa, revisión antes de publicar, foco en alquiler por meses en la región y una app pensada para señal débil. El inquilino busca gratis; el arrendador paga una suscripción.
-->

---

# La app real, funcionando hoy

<div style="display:flex;flex-direction:column;align-items:center;margin-top:-4px">
<video src="/demo.mp4" poster="/demo-poster.jpg" controls preload="auto" style="width:800px;border-radius:14px;border:1px solid #d7e4dd;box-shadow:0 10px 30px rgba(11,110,79,.18)"></video>
<div class="small" style="margin-top:12px">MVP web real: Next.js · NestJS · Supabase (PostgreSQL). Datos de prueba de Puerto Maldonado.</div>
</div>

<!--
[1:55–3:05] ENTRADA (10 s, antes de dar play): "Les contamos el problema; ahora véanlo funcionando. Son unos cuarenta segundos de la aplicación real, con el inquilino y con el arrendador." Dar play y callar: el video tiene voz en off propia (43 s). RETOMA (17 s): "Eso no es una maqueta: es una aplicación real, que funciona hoy. El inquilino encuentra y contacta en segundos, y el arrendador publica sin complicarse. Esa base está lista para crecer." Si preguntan la tecnología: Next.js, NestJS y Supabase (PostgreSQL), backend en Render.
-->

---

# Validamos barato hoy; luego AWS São Paulo

<div style="display:flex;gap:16px;align-items:stretch;margin-top:6px">
<div class="box" style="flex:1"><b>App UBIKHA</b>Web hoy · móvil con señal débil (hoja de ruta)</div><div class="arrow">→</div>
<div style="display:flex;flex-direction:column;gap:10px;flex:1"><div class="box"><b>Cognito</b>Login y roles</div><div class="box hl"><b>API Gateway</b>Una sola entrada</div></div><div class="arrow">→</div>
<div style="display:flex;flex-direction:column;gap:10px;flex:1"><div class="box"><b>λ Usuarios</b></div><div class="box"><b>λ Búsqueda</b></div><div class="box"><b>λ Publicaciones</b></div></div><div class="arrow">→</div>
<div style="display:flex;flex-direction:column;gap:10px;flex:1.1"><div class="box"><b>RDS Multi-AZ</b>Base de datos relacional</div><div class="box"><b>S3 + CloudFront</b>Fotos cerca del usuario</div></div>
</div>
<div style="display:flex;align-items:stretch;gap:22px;margin-top:34px">
<div style="flex:1.15;background:#fff;border:1px solid #d7e4dd;border-radius:14px;padding:18px 24px">
<div class="mut" style="font-size:16px;letter-spacing:.06em;text-transform:uppercase">Hoy · MVP en producción</div>
<div style="display:flex;gap:30px;align-items:center;margin-top:14px">
<div class="lg"><img src="/logos/nextdotjs.svg"><span>Next.js</span></div>
<div class="lg"><img src="/logos/nestjs.svg"><span>NestJS</span></div>
<div class="lg"><img src="/logos/supabase.svg"><span>Supabase</span></div>
<div class="lg"><img src="/logos/render.svg"><span>Render</span></div>
</div></div>
<div class="arrow" style="align-self:center">→</div>
<div style="flex:1;background:#fff;border:2px solid #0b6e4f;border-radius:14px;padding:18px 24px">
<div class="mut" style="font-size:16px;letter-spacing:.06em;text-transform:uppercase">Objetivo · presupuestado</div>
<div style="display:flex;gap:18px;align-items:center;margin-top:10px">
<div class="lg"><img src="/logos/amazonaws.svg" style="height:46px"><span>AWS São Paulo</span></div>
<div style="margin-left:auto;text-align:right"><div class="num" style="font-size:40px">US$ 69.59</div><div class="mut" style="font-size:15px">al mes · sin comprar servidores</div></div>
</div></div>
</div>

<!--
[3:05–3:45] Hoy el producto corre sobre servicios baratos, suficientes para validar. Lo siguiente es llevarlo a la nube de Amazon, en su región de São Paulo: se paga solo por lo que se usa, no compramos servidores y los datos van cifrados. Cuesta unos setenta dólares al mes. La app móvil que funciona con señal débil, clave en Madre de Dios, y la migración a la nube ya están presupuestadas en la inversión y aún no están construidas. (Solo si preguntan: Cognito, API Gateway, 3 Lambdas, RDS Multi-AZ, S3 + CloudFront.)
-->

---

# Cobramos al arrendador; el inquilino entra gratis

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px">
<div class="card"><h3>Plan Pro</h3><div class="p">S/ 39<span class="small"> / mes</span></div><p>Hasta 3 publicaciones</p></div>
<div class="card hl"><h3>Plan Gestión</h3><div class="p">S/ 99<span class="small"> / mes</span></div><p>Hasta 10 publicaciones</p></div>
<div class="card"><h3>Anuncio destacado</h3><div class="p">S/ 15</div><p>7 días arriba del catálogo · ~8 por cliente al año</p></div>
</div>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:34px">
<div><div class="num">S/ 200</div><div class="mut">CAC por arrendador</div></div>
<div><div class="num">2 %</div><div class="mut">churn mensual</div></div>
<div><div class="num">S/ 740</div><div class="mut">ingreso por cliente al año</div></div>
<div><div class="num">S/ 3,281</div><div class="mut">LTV por cliente</div></div>
<div><div class="num" style="color:#ff6b4a">16×</div><div class="mut">LTV / CAC</div></div>
</div>
<div class="small" style="margin-top:20px">Ingresos: S/ 42,156 (año 1) → S/ 208,799 (año 5) · LTV/CAC: cálculo propio · Cobro en la app: siguiente paso</div>
<div style="margin-top:14px"><b style="font-size:19px">Aliados</b> <span class="chip">UNAMAD: embajadores</span><span class="chip">ProInnóvate: a postular</span></div>

<!--
[3:45–4:45] ¿Y cómo gana dinero UBIKHA? El inquilino busca gratis; quien paga es el arrendador, por suscripción. Plan Pro: 39 soles al mes, hasta tres anuncios. Plan Gestión: 99 soles, hasta diez. Y el anuncio destacado: 15 soles por una semana arriba del catálogo. Con 57 arrendadores en el año uno ingresamos unos 42 mil soles; con 247 en el año cinco, casi 209 mil. Captar a cada arrendador cuesta 200 soles, y ahí entran nuestros aliados: la UNAMAD y otras universidades aportan los embajadores que los captan. Además postularemos a ProInnóvate cuando abra su convocatoria para nuestra región; no lo damos por asumido en las cifras. Asumimos 2 % de bajas al mes y 4.5 % de comisión de cobro. Cada cliente deja unos 740 soles al año y, según nuestro propio cálculo, vale unas dieciséis veces lo que cuesta captarlo. El cobro dentro de la app es el siguiente paso.
-->

---

# Viable a 5 años: VAN S/ 51,954 y TIR 28.6 %

<div class="grid2">
<div>
<div class="stat"><span>Inversión inicial</span><b>S/ 62,977</b></div>
<div class="stat"><span>VAN económico (WACC 12.7 %)</span><b class="g">S/ 51,954</b></div>
<div class="stat"><span>TIR económica</span><b class="g">28.6 %</b></div>
<div class="stat"><span>Beneficio / costo</span><b>1.82</b></div>
<div class="stat"><span>Payback</span><b>3.6 años</b></div>
<div class="stat"><span>VAN / TIR del inversionista (COK 16 %)</span><b>S/ 42,602 · 34.2 %</b></div>
</div>
<div>
<Charts kind="flow" />
<div class="small" style="margin-top:6px"><span style="color:#0b6e4f">■</span> Ingresos &nbsp;<span style="color:#c5cfca">■</span> OPEX · Año 5: S/ 208,799 vs S/ 80,356 · EBITDA positivo desde el año 2</div>
<div style="margin-top:12px"><span class="chip">60 % capital propio S/ 37,786</span><span class="chip">40 % préstamo S/ 25,191 al 11 %</span></div>
<div style="margin-top:6px"><span class="chip">VAN &gt; 0 aun con tasa de 22 % (S/ 17,200)</span></div>
</div>
</div>

<!--
[4:45–6:10] La inversión inicial es de 62,977 soles, financiada 60% con capital propio y 40% con un préstamo al 11%. A 5 años, el VAN económico es de 52 mil soles al WACC de 12.7%, con TIR de 28.6% y beneficio-costo de 1.82. El payback es de 3.6 años. Año 1 es pérdida, EBITDA positivo desde el año 2, y el VAN sigue siendo positivo incluso descontando al 22%.
-->

---

# En 10,000 escenarios, UBIKHA crea valor en <span style="color:#0b6e4f">84 %</span>

<div class="grid2">
<div><Charts kind="hist" /><div style="margin-top:10px"><span class="chip">Clientes</span><span class="chip">Crecimiento</span><span class="chip">Churn</span><span class="chip">CAC</span><span class="chip">Precio</span><span class="chip">Destacados</span><span class="chip">CAPEX</span></div></div>
<div>
<div class="stat"><span>P(VAN &gt; 0)</span><b class="g">84.0 %</b></div>
<div class="stat"><span>VAN medio</span><b>S/ 43,864</b></div>
<div class="stat"><span>Percentil 5 del VAN</span><b class="c">−S/ 22,819</b></div>
<div class="stat"><span>VaR 95 % (media − P5)</span><b class="c">S/ 66,683</b></div>
<div style="margin-top:12px;font-size:16px;font-weight:700">Qué mueve el VAN <span class="small" style="font-weight:500"><span style="color:#ff6b4a">■</span> peor caso del rango · <span style="color:#0b6e4f">■</span> mejor caso</span></div><Charts kind="tornado" />
</div>
</div>
<div class="small" style="margin-top:6px">Distribuciones triangulares: clientes y crecimiento ±40 %, churn 1–4 %, CAC S/ 150–300, precio ±10 %, destacados 5–11, CAPEX −10 %/+30 %. Código y 10,000 corridas entregados.</div>

<!--
[6:10–7:15] Simulamos 10 mil escenarios variando clientes, crecimiento, churn, CAC, precio, destacados y CAPEX. En 84% de los casos el VAN es positivo; el VAN medio es 44 mil soles. El peor 5% pierde más de 22 mil, y el VaR al 95% es 66 mil respecto a la media. La lectura: el riesgo está en conseguir clientes, no en la tecnología ni en la nube. Por eso el plan arranca con embajadores universitarios en una sola ciudad.
-->

---

# Un tablero para decidir con datos

<Dashboard />

<!--
[7:15–8:40] Este es el tablero conectado al modelo: cambien un supuesto y se recalculan VAN, TIR, payback y LTV sobre CAC en vivo. Si el crecimiento baja o el churn sube, vemos al instante dónde el proyecto deja de crear valor. [En vivo: botón Pesimista, luego Optimista, luego mover crecimiento y churn.]
-->

---

# Escalar ciudades, no el equipo

<div style="display:flex;justify-content:space-between;text-align:center;margin-top:10px">
<div><div class="num">57</div><div class="mut">Año 1<br>Puerto Maldonado</div></div>
<div><div class="num">97</div><div class="mut">Año 2<br>+ Pucallpa y Tarapoto</div></div>
<div><div class="num">146</div><div class="mut">Año 3</div></div>
<div><div class="num">198</div><div class="mut">Año 4</div></div>
<div><div class="num" style="color:#ff6b4a;font-size:60px">247</div><div class="mut">Año 5<br>arrendadores pagando</div></div>
</div>
<div style="margin-top:34px">
<div><b style="font-size:19px">Impacto regional</b><div style="margin-top:8px"><span class="chip">Menos recorridos: la búsqueda empieza en el celular</span><span class="chip">Menos estafas</span><span class="chip">Mejor uso de viviendas existentes</span></div>
<div class="small" style="margin-top:14px">Abrir una ciudad = activar su catálogo + un practicante de moderación (S/ 600 al mes desde el año 2).</div></div></div>

<!--
[8:40–9:15] Sin crecer el equipo, pasamos de 57 arrendadores en el año 1 a 247 en el año 5, abriendo Pucallpa y Tarapoto en el año 2. Abrir una ciudad cuesta un practicante, no un equipo nuevo. El impacto: menos recorridos en mototaxi, menos estafas y mejor uso de las viviendas que ya existen.
-->

---

# Buscamos S/ 37,786 de capital para lanzar

<div style="display:flex;height:84px;border-radius:14px;overflow:hidden;font-weight:700;color:#fff;font-size:17px">
<div style="width:76.5%;background:#0b6e4f;padding:0 24px;line-height:84px;font-size:22px">Desarrollo S/ 45,600</div><div style="width:5%;background:#3f9b7b"></div><div style="width:18.5%;background:#ff6b4a;padding:0 14px;line-height:84px;font-size:18px;white-space:nowrap">Equipos S/ 11,050</div>
</div>
<div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:20px;margin-top:30px">
<div class="card" style="padding:26px 28px"><div class="mut" style="font-size:19px">Inversión total<br>(CAPEX + capital de trabajo)</div><div class="num" style="font-size:60px;margin-top:14px;color:#1c2b25">S/ 62,977</div></div>
<div class="card hl" style="padding:26px 28px"><div class="mut" style="font-size:19px">Capital propio / ángel<br>(60 %)</div><div class="num" style="font-size:60px;margin-top:14px">S/ 37,786</div></div>
<div class="card" style="padding:26px 28px"><div class="mut" style="font-size:19px">Préstamo bancario al 11 %<br>(40 %)</div><div class="num" style="font-size:60px;margin-top:14px;color:#1c2b25">S/ 25,191</div></div>
</div>
<div style="margin-top:46px;font-size:38px;font-weight:800">ubikha · decidir dónde vivir, <span style="color:#0b6e4f">sin adivinar.</span> Gracias.</div>

<!--
[9:15–10:00] Pedimos 37,786 soles de capital: el 76% va al desarrollo y el resto a cumplimiento legal y equipos. Con eso, el proyecto devuelve un VAN de 52 mil soles y una TIR de 28.6%, y la simulación dice que crea valor en 84% de los escenarios. UBIKHA: decidir dónde vivir, sin adivinar. Gracias; estamos atentos a sus preguntas.
-->
