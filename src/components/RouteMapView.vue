<template>
  <section class="panel map-panel">
    <div class="panel-header">
      <h2>地理路线图</h2>
      <span class="panel-tag">主方案 A · OSM · 红虚线=转场/缺 GPX</span>
    </div>
    <p class="body-text map-intro">
      实线来自仓库 <code class="mono">gpx/</code> 轨迹拼接；胡志明→顺化转场、沙湾→他曲、泰马过境及马西海岸暂无 GPX 段为示意连线，出发前仍以逐日表 + GPX 核验为准。
    </p>
    <div class="map-legend">
      <span v-for="item in legendItems" :key="item.id" class="map-legend-item">
        <i class="map-legend-swatch" :style="{ backgroundColor: item.color }"></i>
        {{ item.label }}
      </span>
      <span class="map-legend-item">
        <i class="map-legend-swatch map-legend-swatch--dashed"></i>
        转场 / 示意
      </span>
    </div>
    <div v-if="loadError" class="map-status map-status--error">{{ loadError }}</div>
    <div v-else-if="loading" class="map-status">正在加载 GPX…（{{ loadedCount }}/{{ totalGpx }}）</div>
    <div ref="mapEl" class="route-map" role="application" aria-label="五国骑行地理路线图"></div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { parseGpxTrackPoints } from '../utils/parseGpx.js'
import {
  MAIN_ROUTE_CITY_MARKERS,
  MAIN_ROUTE_GPX_CHAIN,
  MAIN_ROUTE_LINE_SEGMENTS,
  MAP_COUNTRY_COLORS,
  gpxAssetUrl
} from '../data/routeMapManifest.js'

const mapEl = ref(null)
const mapInstance = shallowRef(null)
const layerGroup = shallowRef(null)
const loading = ref(true)
const loadedCount = ref(0)
const loadError = ref('')

const totalGpx = MAIN_ROUTE_GPX_CHAIN.length

const legendItems = [
  { id: 'vn', label: '越南', color: MAP_COUNTRY_COLORS.vn },
  { id: 'la', label: '老挝', color: MAP_COUNTRY_COLORS.la },
  { id: 'th', label: '泰国', color: MAP_COUNTRY_COLORS.th },
  { id: 'my', label: '马来西亚', color: MAP_COUNTRY_COLORS.my },
  { id: 'sg', label: '新加坡', color: MAP_COUNTRY_COLORS.sg }
]

function polylineOpts(country, dashed) {
  return {
    color: MAP_COUNTRY_COLORS[country] ?? '#334155',
    weight: dashed ? 3 : 4,
    opacity: dashed ? 0.85 : 0.92,
    dashArray: dashed ? '10 8' : undefined
  }
}

async function fetchGpxTrack(file) {
  const res = await fetch(gpxAssetUrl(file))
  if (!res.ok) throw new Error(`无法加载 ${file}（${res.status}）`)
  const text = await res.text()
  return parseGpxTrackPoints(text)
}

function initMap() {
  if (!mapEl.value || mapInstance.value) return
  const map = L.map(mapEl.value, {
    scrollWheelZoom: true,
    preferCanvas: true
  }).setView([14.5, 105.5], 6)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map)

  const group = L.featureGroup().addTo(map)
  mapInstance.value = map
  layerGroup.value = group
}

function addCityMarkers(group) {
  for (const city of MAIN_ROUTE_CITY_MARKERS) {
    const color = MAP_COUNTRY_COLORS[city.country]
    const marker = L.circleMarker([city.lat, city.lng], {
      radius: 7,
      color: '#ffffff',
      weight: 2,
      fillColor: color,
      fillOpacity: 1
    })
    marker.bindTooltip(city.name, { direction: 'top', offset: [0, -6] })
    marker.addTo(group)
  }
}

async function drawRoutes() {
  loading.value = true
  loadError.value = ''
  loadedCount.value = 0

  try {
    initMap()
    const group = layerGroup.value
    if (!group) return

    group.clearLayers()
    const bounds = L.latLngBounds()

    for (const seg of MAIN_ROUTE_GPX_CHAIN) {
      const latlngs = await fetchGpxTrack(seg.file)
      loadedCount.value += 1
      if (latlngs.length < 2) continue
      L.polyline(latlngs, polylineOpts(seg.country, false)).addTo(group)
      for (const p of latlngs) bounds.extend(p)
    }

    for (const seg of MAIN_ROUTE_LINE_SEGMENTS) {
      if (seg.coords.length < 2) continue
      const line = L.polyline(seg.coords, polylineOpts(seg.country, !!seg.dashed)).addTo(group)
      if (seg.label) line.bindTooltip(seg.label, { sticky: true })
      for (const p of seg.coords) bounds.extend(p)
    }

    addCityMarkers(group)

    if (bounds.isValid()) {
      mapInstance.value?.fitBounds(bounds, { padding: [32, 32], maxZoom: 8 })
    }
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : '地图加载失败'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  drawRoutes()
})

onBeforeUnmount(() => {
  mapInstance.value?.remove()
  mapInstance.value = null
  layerGroup.value = null
})
</script>