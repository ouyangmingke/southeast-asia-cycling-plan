<template>
  <div class="view-stack">
    <section class="panel">
      <div class="panel-header">
        <div>
          <h2>出发前必须完成的核验清单</h2>
          <span class="panel-tag">勾选进度自动保存在当前浏览器本地</span>
        </div>
        <div class="progress-actions">
          <span class="mono progress-text">{{ preDoneCount }} / {{ preDepartureChecklist.length }}</span>
          <button class="btn-ghost" @click="resetPreChecklist">重置</button>
        </div>
      </div>

      <div class="progress-track">
        <div
          class="progress-fill"
          :style="{ width: (preDoneCount / preDepartureChecklist.length * 100) + '%' }"
        ></div>
      </div>

      <div class="checklist-grid">
        <label
          v-for="item in preDepartureChecklist"
          :key="item.id"
          class="check-item"
          :class="{ checked: preChecked[item.id] }"
        >
          <input type="checkbox" v-model="preChecked[item.id]" />
          <div class="check-body">
            <span class="check-cat">{{ item.category }}</span>
            <span class="check-label">{{ item.label }}</span>
          </div>
        </label>
      </div>
    </section>

    <section class="two-col">
      <div class="panel">
        <div class="panel-header">
          <h2>住宿筛选 5 条硬标准</h2>
          <span class="panel-tag">存车安全 &gt; 酒店星级</span>
        </div>
        <ul class="bullet-list">
          <li v-for="(rule, i) in accommodationRules" :key="i">{{ rule }}</li>
        </ul>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>随车维修与耗材准备</h2>
            <span class="panel-tag">可勾选备货对账</span>
          </div>
          <div class="progress-actions">
            <span class="mono progress-text">{{ gearDoneCount }} / {{ repairGearChecklist.length }}</span>
            <button class="btn-ghost" @click="resetGearChecklist">重置</button>
          </div>
        </div>
        <div class="checklist-compact">
          <label
            v-for="g in repairGearChecklist"
            :key="g.id"
            class="check-item compact"
            :class="{ checked: gearChecked[g.id] }"
          >
            <input type="checkbox" v-model="gearChecked[g.id]" />
            <span class="check-label">{{ g.label }}</span>
          </label>
        </div>
        <div class="repair-cities">
          <strong>沿途重点维修补给城市：</strong>
          <span>{{ repairCities.join(' · ') }}</span>
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2>分区域住宿策略</h2>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 120px">地区</th>
              <th>住宿策略</th>
              <th style="width: 180px">核心目的</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in accommodationByRegion" :key="row.region">
              <td><strong>{{ row.region }}</strong></td>
              <td>{{ row.strategy }}</td>
              <td>{{ row.focus }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2>五国补给策略对比</h2>
        <span class="panel-tag">老挝段需重点防断水断粮</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 100px">国家</th>
              <th style="width: 240px">补给密度情况</th>
              <th>执行建议</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in supplyStrategies" :key="s.country">
              <td><strong>{{ s.country }}</strong></td>
              <td>{{ s.status }}</td>
              <td>{{ s.advice }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, watch } from 'vue'
import {
  accommodationByRegion,
  accommodationRules,
  preDepartureChecklist,
  repairCities,
  repairGearChecklist,
  supplyStrategies
} from '../data/cyclingPlan'

const PRE_KEY = 'sea_cycling_pre_checklist_v1'
const GEAR_KEY = 'sea_cycling_gear_checklist_v1'

const loadState = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const preChecked = reactive(loadState(PRE_KEY))
const gearChecked = reactive(loadState(GEAR_KEY))

watch(
  preChecked,
  (val) => {
    try {
      localStorage.setItem(PRE_KEY, JSON.stringify(val))
    } catch {}
  },
  { deep: true }
)

watch(
  gearChecked,
  (val) => {
    try {
      localStorage.setItem(GEAR_KEY, JSON.stringify(val))
    } catch {}
  },
  { deep: true }
)

const preDoneCount = computed(
  () => preDepartureChecklist.filter((item) => preChecked[item.id]).length
)

const gearDoneCount = computed(
  () => repairGearChecklist.filter((item) => gearChecked[item.id]).length
)

const resetPreChecklist = () => {
  Object.keys(preChecked).forEach((k) => {
    preChecked[k] = false
  })
}

const resetGearChecklist = () => {
  Object.keys(gearChecked).forEach((k) => {
    gearChecked[k] = false
  })
}
</script>
