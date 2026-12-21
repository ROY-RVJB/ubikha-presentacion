<script setup>
import { reactive, computed } from 'vue'
import { BASE, model } from './model.js'
import data from '../data.json'
const p = reactive({ ...BASE })
const sliders = [
  { k: 'g', label: 'Ritmo de crecimiento', min: 0.6, max: 1.4, step: 0.05, fmt: (v) => v.toFixed(2) + '×' },
  { k: 'pro0', label: 'Clientes Plan Pro (año 1)', min: 27, max: 63, step: 1, fmt: (v) => v },
  { k: 'ges0', label: 'Clientes Plan Gestión (año 1)', min: 7, max: 17, step: 1, fmt: (v) => v },
  { k: 'churn', label: 'Churn mensual', min: 0.01, max: 0.04, step: 0.0025, fmt: (v) => (v * 100).toFixed(2) + ' %' },
  { k: 'cac', label: 'CAC (S/)', min: 150, max: 300, step: 10, fmt: (v) => 'S/ ' + v },
  { k: 'price', label: 'Precio de planes', min: 0.9, max: 1.1, step: 0.01, fmt: (v) => (v * 100).toFixed(0) + ' %' },
  { k: 'dest', label: 'Destacados / cliente / año', min: 5, max: 11, step: 1, fmt: (v) => v },
  { k: 'capex', label: 'CAPEX (sobrecosto)', min: 0.9, max: 1.3, step: 0.05, fmt: (v) => (v * 100).toFixed(0) + ' %' },
]
const presets = {
  Pesimista: { g: 0.9, pro0: 40, ges0: 11, churn: 0.03, cac: 250, price: 1, dest: 8, capex: 1.1 },
  Base: { ...BASE },
  Optimista: { g: 1.1, pro0: 50, ges0: 13, churn: 0.015, cac: 180, price: 1.05, dest: 8, capex: 1 },
}
const set = (n) => Object.assign(p, presets[n])
const r = computed(() => model(p))
const b = model(BASE)
const s = (v) => 'S/ ' + Math.round(v).toLocaleString('es-PE')
const max = computed(() => Math.max(...r.value.cum.map(Math.abs), 1))
const pos = (v) => (v >= 0 ? 'ok' : 'bad')
</script>
<template>
  <div class="dash" id="dash">
    <div class="dash-head">
      <b>UBIKHA · Control ejecutivo</b>
      <span class="scen"><button v-for="(v, n) in presets" :key="n" :id="'sc-' + n" @click="set(n)">{{ n }}</button></span>
    </div>
    <div class="dash-body">
      <div class="kpis">
        <div class="kpi"><small>VAN</small><b :class="pos(r.van)" id="k-van">{{ s(r.van) }}</b><i>base {{ s(b.van) }}</i></div>
        <div class="kpi"><small>TIR</small><b :class="r.tir > 0.127 ? 'ok' : 'bad'" id="k-tir">{{ (r.tir * 100).toFixed(1) }} %</b><i>WACC 12.7 %</i></div>
        <div class="kpi"><small>B/C</small><b :class="r.bc > 1 ? 'ok' : 'bad'">{{ r.bc.toFixed(2) }}</b><i>base {{ b.bc.toFixed(2) }}</i></div>
        <div class="kpi"><small>Payback</small><b>{{ r.payback ? r.payback.toFixed(1) + ' años' : '> 5 años' }}</b><i>base {{ b.payback.toFixed(1) }}</i></div>
        <div class="kpi"><small>LTV / CAC</small><b>{{ r.ltvcac.toFixed(1) }}×</b><i>LTV {{ s(r.ltv) }}</i></div>
        <div class="kpi"><small>Ingresos año 5</small><b>{{ s(r.ing[4]) }}</b><i>{{ r.clientes[4] }} clientes</i></div>
      </div>
      <div class="mid">
        <div class="chart">
          <small>Flujo de caja libre acumulado (S/)</small>
          <div class="bars">
            <div v-for="(c, i) in r.cum" :key="i" class="bcol">
              <div class="half up"><div v-if="c >= 0" class="bar g" :style="{ height: (c / max) * 100 + '%' }"></div></div>
              <div class="half dn"><div v-if="c < 0" class="bar c" :style="{ height: (-c / max) * 100 + '%' }"></div></div>
              <em>{{ i === 0 ? 'A0' : 'A' + i }}</em>
            </div>
          </div>
        </div>
        <div class="sl">
          <label v-for="x in sliders" :key="x.k"><span>{{ x.label }}</span>
            <input type="range" :id="'s-' + x.k" :min="x.min" :max="x.max" :step="x.step" v-model.number="p[x.k]" />
            <b>{{ x.fmt(p[x.k]) }}</b></label>
        </div>
      </div>
    </div>
    <div class="dash-foot">Montecarlo (10,000 escenarios): P(VAN&gt;0) = {{ (data.mc.p_pos * 100).toFixed(1) }} % · Pesimista ≈ percentil 10 del Montecarlo (−10 % captación, churn 3 %, CAC S/ 250, CAPEX +10 %) · los controles recalculan el modelo del Excel en vivo</div>
  </div>
</template>
<style scoped>
.dash{border:1px solid #dfe7e2;border-radius:18px;background:#fff;box-shadow:0 6px 24px rgba(11,110,79,.08);overflow:hidden;font-size:17px}
.dash-head{display:flex;justify-content:space-between;align-items:center;padding:12px 24px;border-bottom:1px solid #eef2ef;font-size:21px}
.scen button{margin-left:8px;border:1px solid #cfdcd5;background:#f4f8f5;border-radius:999px;padding:5px 16px;font-size:16px;cursor:pointer}
.scen button:hover{background:#0b6e4f;color:#fff}
.dash-body{padding:14px 24px;background:#f5f8f6}
.kpis{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.kpi{background:#fff;border-radius:12px;padding:10px 14px;display:flex;flex-direction:column}
.kpi small{color:#6b7b73;font-size:14px}.kpi b{font-size:28px;line-height:1.15}.kpi i{font-style:normal;color:#8a9a92;font-size:13px}
.ok{color:#0b6e4f}.bad{color:#e0533a}
.mid{display:grid;grid-template-columns:5fr 7fr;gap:16px;margin-top:12px}
.chart{background:#fff;border-radius:12px;padding:8px 12px}.chart small{color:#6b7b73;font-size:14px}
.bars{display:flex;gap:8px;height:215px;margin-top:4px}
.bcol{flex:1;display:flex;flex-direction:column;align-items:center}.half{flex:1;width:100%;display:flex}.up{align-items:flex-end}.dn{align-items:flex-start}
.bar{width:100%;border-radius:4px}.g{background:#0b6e4f}.c{background:#ff6b4a}.bcol em{font-size:13px;color:#6b7b73;font-style:normal}
.sl{background:#fff;border-radius:12px;padding:10px 16px;display:grid;grid-template-columns:1fr 1fr;gap:6px 24px}
.sl label{display:grid;grid-template-columns:1fr auto;font-size:14px;color:#44544c}.sl input{grid-column:1/3;accent-color:#0b6e4f;height:14px}.sl b{color:#0b6e4f}
.dash-foot{padding:8px 24px;font-size:14px;color:#6b7b73;border-top:1px solid #eef2ef}
</style>
