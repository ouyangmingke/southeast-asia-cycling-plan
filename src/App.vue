<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <span class="brand-dot"></span>
          <span class="brand-title">东南亚五国骑行</span>
        </div>

        <nav class="nav-desktop" aria-label="主导航">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            class="nav-btn"
            :class="{ active: activeTab === tab.id }"
            @click="switchTab(tab.id)"
          >
            {{ tab.label }}
          </button>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <OverviewView v-if="activeTab === 'overview'" />
      <ItineraryView v-else-if="activeTab === 'itinerary'" />
      <CrossingsView v-else-if="activeTab === 'crossings'" />
      <LogisticsView v-else-if="activeTab === 'logistics'" />
    </main>

    <nav class="nav-mobile" aria-label="移动端底部导航">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="mobile-tab"
        :class="{ active: activeTab === tab.id }"
        @click="switchTab(tab.id)"
      >
        <span class="mobile-icon">{{ tab.icon }}</span>
        <span>{{ tab.shortLabel }}</span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OverviewView from './components/OverviewView.vue'
import ItineraryView from './components/ItineraryView.vue'
import CrossingsView from './components/CrossingsView.vue'
import LogisticsView from './components/LogisticsView.vue'

const tabs = [
  { id: 'overview', label: '总览与路线', shortLabel: '总览', icon: '🗺️' },
  { id: 'itinerary', label: '逐日行程', shortLabel: '行程', icon: '📅' },
  { id: 'crossings', label: '跨境与转场', shortLabel: '跨境', icon: '🛂' },
  { id: 'logistics', label: '后勤与清单', shortLabel: '清单', icon: '✅' }
]

const activeTab = ref('overview')

const switchTab = (id) => {
  activeTab.value = id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
