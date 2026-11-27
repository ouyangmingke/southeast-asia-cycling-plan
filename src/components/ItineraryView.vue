<template>
  <div class="view-stack">
    <section class="panel filter-panel">
      <div class="filter-row">
        <div class="filter-group">
          <button
            v-for="tab in countryFilters"
            :key="tab.id"
            class="chip"
            :class="{ active: selectedCountry === tab.id }"
            @click="selectedCountry = tab.id"
          >
            {{ tab.label }}
          </button>
          <button
            v-for="tab in branchFilters"
            :key="tab.id"
            class="chip chip-branch"
            :class="{ active: selectedCountry === tab.id }"
            @click="selectedCountry = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
        <div class="filter-group">
          <button
            v-for="t in typeFilters"
            :key="t.id"
            class="chip chip-soft"
            :class="{ active: selectedType === t.id }"
            @click="selectedType = t.id"
          >
            {{ t.label }}
          </button>
        </div>
      </div>

      <div class="search-row">
        <input
          v-model.trim="searchQuery"
          type="search"
          class="search-input"
          placeholder="搜索天数、城市或关键词（例如：D26、海云岭、Phine、Dien Chau）"
        />
        <span class="result-count">当前匹配 {{ totalMatchedDays }} 天</span>
      </div>
    </section>

    <div v-if="filteredSections.length === 0" class="panel empty-state">
      没有找到匹配的日程，请调整筛选条件或清空搜索关键词。
    </div>

    <section
      v-for="sec in filteredSections"
      :key="sec.id"
      class="panel"
      :class="sectionPanelClass(sec)"
    >
      <div class="panel-header">
        <div>
          <div class="sec-country">{{ sec.countryName }}</div>
          <h2>{{ sec.sectionTitle }}</h2>
        </div>
        <span class="panel-tag">{{ sec.days.length }} 天</span>
      </div>

      <div v-if="sec.highlights?.length" class="highlight-box">
        <span v-for="(h, i) in sec.highlights" :key="i" class="highlight-item">• {{ h }}</span>
      </div>

      <div v-if="sec.id === 'th-a-pakchong-bkk'" class="fork-legend" aria-label="考艾分叉方案色标">
        <span class="fork-legend-item fork-legend-a">底色：方案 A（默认）</span>
        <span class="fork-legend-item fork-legend-b">底色：方案 B（备选）</span>
      </div>

      <div class="table-scroll">
        <table class="data-table itinerary-table">
          <thead>
            <tr>
              <th style="width: 64px">天数</th>
              <th style="width: 68px">日期</th>
              <th>骑行 / 行程安排</th>
              <th style="min-width: 220px">景观 / 备注</th>
              <th style="width: 120px">预计里程</th>
              <th style="width: 92px">类型</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(d, dayIdx) in sec.days"
              :key="`${sec.id}-${d.day}-${dayIdx}`"
              :class="['row-' + d.type, forkSchemeRowClass(d.route)]"
            >
              <td class="mono"><strong>{{ d.day }}</strong></td>
              <td class="mono">{{ d.date }}</td>
              <td>
                <div class="route-main">{{ d.route }}</div>
              </td>
              <td class="poi-cell">
                <span v-if="d.note" class="route-note">{{ d.note }}</span>
                <span v-else class="poi-empty">—</span>
              </td>
              <td class="mono">{{ d.distance }}</td>
              <td>
                <span class="type-badge" :class="'badge-' + d.type">{{ typeLabel(d.type) }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { itinerarySections } from '../data/cyclingPlan'

const selectedCountry = ref('all')
const selectedType = ref('all')
const searchQuery = ref('')

const countryFilters = [
  { id: 'all', label: '全部行程' },
  { id: 'vietnam', label: '🇻🇳 越南 (28)' },
  { id: 'laos', label: '🇱🇦 老挝主 A' },
  { id: 'thailand-a', label: '🇹🇭 泰国主 A（廊开→合艾）' },
  { id: 'malaysia', label: '🇲🇾 马来西海岸 (D59+)' },
  { id: 'singapore', label: '🇸🇬 新加坡 (2)' }
]

const branchFilters = [
  { id: 'branch-la-th', label: '老挝-泰国支线' },
  { id: 'branch-th-my', label: '泰马支线' }
]

const typeFilters = [
  { id: 'all', label: '全部类型' },
  { id: 'ride', label: '骑行日' },
  { id: 'rest', label: '休息/游览' },
  { id: 'border', label: '边境过境' },
  { id: 'transfer', label: '整车转场' },
  { id: 'flex', label: '浮动日' }
]

const typeLabel = (type) => {
  const map = {
    ride: '骑行',
    rest: '休息/游览',
    border: '边境日',
    transfer: '转场',
    flex: '浮动日'
  }
  return map[type] || type
}

/** 考艾分叉表：A 默认 / B 备选 分行底色 */
const forkSchemeRowClass = (route) => {
  if (!route) return ''
  if (route.includes('默认 A')) return 'row-scheme-a'
  if (route.includes('方案 B') && route.includes('考艾')) return 'row-scheme-b'
  return ''
}

const sectionPanelClass = (sec) => (sec.planRole === 'branch' ? 'panel-branch' : '')

const matchCountryFilter = (sec, filterId) => {
  if (filterId === 'all') return true
  if (filterId === 'branch-la-th') return sec.countryId === 'scheme-b'
  if (filterId === 'branch-th-my') return sec.planRole === 'branch'
  return sec.countryId === filterId
}

const filteredSections = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return itinerarySections
    .filter((sec) => matchCountryFilter(sec, selectedCountry.value))
    .map((sec) => {
      const days = sec.days.filter((d) => {
        const matchType = selectedType.value === 'all' || d.type === selectedType.value
        if (!matchType) return false
        if (!q) return true
        return (
          d.day.toLowerCase().includes(q) ||
          d.date.toLowerCase().includes(q) ||
          d.route.toLowerCase().includes(q) ||
          (d.note && d.note.toLowerCase().includes(q)) ||
          sec.sectionTitle.toLowerCase().includes(q)
        )
      })
      return { ...sec, days }
    })
    .filter((sec) => sec.days.length > 0)
})

const totalMatchedDays = computed(() =>
  filteredSections.value.reduce((sum, sec) => sum + sec.days.length, 0)
)
</script>
