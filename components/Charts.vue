<script setup>
import data from '../data.json'
const props = defineProps({ kind: String })
const hist = data.mc.hist, hmax = Math.max(...hist.map((h) => h.n))
const tor = data.tornado.slice(0, 6), tmax = Math.max(...tor.flatMap((t) => [Math.abs(t.a - data.base.van), Math.abs(t.b - data.base.van)]))
const ing = [42156, 73936.26, 115100.98, 161810.72, 208798.7], opex = [52209, 61255.26, 68291.52, 74822.98, 80356.32]
const m = Math.max(...ing)
const k = (v) => 'S/ ' + Math.round(v / 1000) + ' mil'
</script>
<template>
  <div v-if="kind === 'hist'" class="hist">
    <div class="hb"><div v-for="(h, i) in hist" :key="i" class="col"><div class="b" :class="h.x1 <= 0 ? 'neg' : h.x0 >= 0 ? 'pos' : 'mix'" :style="{ height: (h.n / hmax) * 100 + '%' }"></div></div></div>
    <div class="ax"><span>{{ k(data.mc.min) }}</span><span>VAN = 0 (línea de corte)</span><span>{{ k(data.mc.max) }}</span></div>
  </div>
  <div v-else-if="kind === 'tornado'" class="tor">
    <div v-for="t in tor" :key="t.var" class="row"><span>{{ t.var }}</span>
      <div class="tb"><div class="lo" :style="{ width: (Math.abs(Math.min(t.a, t.b) - data.base.van) / tmax) * 50 + '%' }"></div><div class="hi" :style="{ width: (Math.abs(Math.max(t.a, t.b) - data.base.van) / tmax) * 50 + '%' }"></div></div></div>
  </div>
  <div v-else class="flow">
    <div v-for="(v, i) in ing" :key="i" class="fc"><div class="pair"><div class="i" :style="{ height: (v / m) * 100 + '%' }"></div><div class="o" :style="{ height: (opex[i] / m) * 100 + '%' }"></div></div><em>Año {{ i + 1 }}</em></div>
  </div>
</template>
<style scoped>
.hist .hb{display:flex;align-items:flex-end;height:300px;gap:3px;border-bottom:2px solid #cfd8d3}.col{flex:1;height:100%;display:flex;align-items:flex-end}.b{width:100%;border-radius:3px 3px 0 0}
.neg{background:#d3dbd7}.pos{background:#0b6e4f}.mix{background:linear-gradient(90deg,#d3dbd7 50%,#0b6e4f 50%)}.ax{display:flex;justify-content:space-between;font-size:14px;color:#6b7b73;margin-top:6px}
.tor .row{display:grid;grid-template-columns:250px 1fr;align-items:center;font-size:15px;margin:7px 0}.tb{display:flex;height:20px;background:#f1f5f2;border-radius:4px;position:relative}
.tb .lo{background:#ff6b4a;margin-left:auto;margin-right:0;width:0}.tb .hi{background:#0b6e4f}.tb{justify-content:center}
.flow{display:flex;gap:18px;height:300px;align-items:flex-end}.fc{flex:1;display:flex;flex-direction:column;height:100%}.pair{flex:1;display:flex;gap:5px;align-items:flex-end}.pair div{flex:1;border-radius:5px 5px 0 0}.i{background:#0b6e4f}.o{background:#d3dbd7}.fc em{text-align:center;font-style:normal;font-size:15px;color:#6b7b73;margin-top:6px}
</style>
