<template>
  <div class="view-stack">
    <section class="hero-card">
      <div class="hero-badge">{{ planMeta.dateRange }} · 主方案 {{ planMeta.totalDays }} 天</div>
      <h1>{{ planMeta.title }}</h1>
      <p class="hero-sub">{{ planMeta.subtitle }}</p>
    </section>

    <section class="kpi-grid">
      <div class="kpi-card">
        <span class="kpi-label">主方案周期</span>
        <strong class="kpi-value">{{ planMeta.totalDays }} 天</strong>
        <span class="kpi-hint">{{ planSummaryKpis.dayRange }}（备线 B 约早 4 天）</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">初步总里程</span>
        <strong class="kpi-value">{{ planMeta.totalDistance }}</strong>
        <span class="kpi-hint">{{ planSummaryKpis.distanceHint }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">骑行 / 跨境日</span>
        <strong class="kpi-value">{{ planMeta.ridingDays }}</strong>
        <span class="kpi-hint">{{ planSummaryKpis.ridingHint }} · {{ planSummaryKpis.ridingDetail }}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">休息 / 转场 / 机动</span>
        <strong class="kpi-value">{{ planMeta.restAndTransferDays }}</strong>
        <span class="kpi-hint">{{ planSummaryKpis.restHint }}；{{ planMeta.bufferDays }}</span>
      </div>
    </section>

    <!-- 主方案 A -->
    <section class="panel">
      <div class="panel-header">
        <h2>主方案 A：五国连续走廊</h2>
        <span class="panel-tag">越/老/新马左→右 · 泰国右→左 · 红虚线=接驳/跨境</span>
      </div>
      <div class="svg-wrap">
        <svg
          :viewBox="`0 0 ${mainTopo.viewW} ${mainTopo.viewH}`"
          class="route-svg"
          role="img"
          aria-label="主方案路线拓扑"
        >
          <template v-for="lane in mainTopo.lanes" :key="lane.id">
            <rect
              class="lane-bg"
              :class="`lane-${lane.id}`"
              x="48"
              :y="lane.y"
              :width="mainTopo.viewW - 64"
              :height="lane.h"
              rx="6"
            />
            <text x="28" :y="lane.y + lane.h / 2 + 4" class="svg-lane">{{ lane.label }}</text>
          </template>

          <path
            v-for="edge in mainTopo.paths"
            :key="edge.id"
            :d="edge.d"
            :class="edge.className"
            :stroke="edge.stroke"
          />

          <g v-for="node in mainTopo.nodes" :key="node.id">
            <circle
              :cx="node.x"
              :cy="node.y"
              :r="node.core ? 8 : 6"
              :fill="node.color"
              stroke="#ffffff"
              :stroke-width="node.core ? 2.5 : 2"
            />
            <text
              :x="node.x"
              :y="node.y + nodeLabelOffset(node).name"
              text-anchor="middle"
              :class="node.core ? 'svg-label svg-label-core' : 'svg-label svg-label-waypoint'"
            >
              {{ node.label }}
            </text>
            <text
              v-if="node.sub"
              :x="node.x"
              :y="node.y + nodeLabelOffset(node).sub"
              text-anchor="middle"
              class="svg-sub"
            >
              {{ node.sub }}
            </text>
          </g>

          <text
            v-for="note in mainTopo.annotations"
            :key="note.id"
            :x="note.x"
            :y="note.y"
            text-anchor="middle"
            :class="note.className || 'svg-alert'"
          >
            {{ note.text }}
          </text>
        </svg>
      </div>
    </section>

    <RouteMapView />

    <!-- 支线 · 老挝 B -->
    <section class="panel panel-alt branch-panel">
      <div class="panel-header">
        <h2>支线 · 老挝 B：沙湾二桥 → 伊桑 → 呵叻</h2>
        <span class="panel-tag">D31 起与主图分岔 · 老挝 B（D31–D32）+ 伊桑 D33–D36 · D41 起并入主图泰国段</span>
      </div>
      <p class="body-text diagram-intro">
        劳保—塞波恩—沙湾与主方案同线，此处不重复。只画<strong>沙湾二桥出境至呵叻</strong>；呵叻之后跟上方主图泰国段；入境马来见下图（逐日见「老挝-泰国支线」）。
      </p>
      <div class="svg-wrap">
        <svg viewBox="0 0 960 100" class="route-svg branch-route-svg" role="img" aria-label="支线老挝 B：沙湾二桥至呵叻分叉拓扑">
          <path d="M 180 55 L 300 55" class="line-transfer" stroke="#dc2626" />
          <path
            d="M 300 55 L 420 55 L 540 55 L 660 55 L 780 55"
            class="line-ride"
            stroke="#0e7490"
          />
          <path
            d="M 780 55 L 840 55"
            class="line-merge"
            stroke="#94a3b8"
            stroke-dasharray="4 3"
          />

          <text x="480" y="22" text-anchor="middle" class="svg-diagram-title">老挝 B 分叉（D31–D36）</text>
          <text x="480" y="36" text-anchor="middle" class="svg-anno">劳保—沙湾前段见主图</text>

          <g v-for="node in altNodes" :key="`${node.label}-${node.x}`">
            <circle
              :cx="node.x"
              :cy="node.y"
              :r="node.core ? 8 : 6"
              :fill="node.color"
              stroke="#ffffff"
              :stroke-width="node.core ? 2.5 : 2"
            />
            <text
              :x="node.x"
              :y="node.y + nodeLabelOffset(node).name"
              text-anchor="middle"
              :class="node.core ? 'svg-label svg-label-core' : 'svg-label svg-label-waypoint'"
            >
              {{ node.label }}
            </text>
            <text
              v-if="node.sub"
              :x="node.x"
              :y="node.y + nodeLabelOffset(node).sub"
              text-anchor="middle"
              class="svg-sub"
            >
              {{ node.sub }}
            </text>
          </g>

          <text x="240" y="48" text-anchor="middle" class="svg-alert">D32 第二桥接驳</text>
          <text x="812" y="48" text-anchor="middle" class="svg-merge-hint">并入主图泰国段</text>
        </svg>
      </div>
    </section>

    <!-- 支线 · 泰马入境 -->
    <section class="panel panel-alt branch-panel">
      <div class="panel-header">
        <h2>支线 · 泰马入境：博他仑 → 亚罗士打（A / B1·B2）</h2>
        <span class="panel-tag">D57 起与主图分岔 · 主序 A（D57–D59）/ 研究 B1·B2 · D59 起并入主图马来段</span>
      </div>
      <p class="body-text diagram-intro">
        主图宋卡—合艾—亚罗士打为<strong>默认 A（Sadao 新路）</strong>。合艾/宋卡府安全不佳或未核实口岸时，改<strong> B1 沙敦陆路</strong>或<strong> B2 渡轮经兰卡威</strong>（未定案，不占主 D 号；细节见「后勤 → 跨境」与逐日「泰马支线」）。
      </p>
      <div class="svg-wrap">
        <svg
          :viewBox="`0 0 ${thMyFork.viewW} ${thMyFork.viewH}`"
          class="route-svg branch-route-svg"
          role="img"
          aria-label="支线泰马入境：主序 A 与 B1 B2 分叉拓扑"
        >
          <text
            :x="thMyFork.header.centerX"
            :y="thMyFork.header.titleY"
            text-anchor="middle"
            class="svg-diagram-title"
          >
            {{ thMyFork.diagramTitle }}
          </text>
          <text
            :x="thMyFork.header.centerX"
            :y="thMyFork.header.leadY"
            text-anchor="middle"
            class="svg-anno"
          >
            {{ thMyFork.diagramLead }}
          </text>

          <path
            v-for="edge in thMyFork.paths"
            :key="edge.id"
            :d="edge.d"
            :class="edge.className"
            :stroke="edge.stroke"
            :stroke-dasharray="edge.className === 'line-merge' ? '4 3' : undefined"
          />

          <g v-for="node in thMyFork.nodes" :key="node.id">
            <circle
              :cx="node.x"
              :cy="node.y"
              :r="node.core ? 8 : 6"
              :fill="node.color"
              stroke="#ffffff"
              :stroke-width="node.core ? 2.5 : 2"
            />
            <text
              :x="node.x"
              :y="node.y + nodeLabelOffset(node).name"
              text-anchor="middle"
              :class="node.core ? 'svg-label svg-label-core' : 'svg-label svg-label-waypoint'"
            >
              {{ node.label }}
            </text>
            <text
              v-if="node.sub"
              :x="node.x"
              :y="node.y + nodeLabelOffset(node).sub"
              text-anchor="middle"
              class="svg-sub"
            >
              {{ node.sub }}
            </text>
          </g>

          <text
            v-for="note in thMyFork.annotations"
            :key="note.id"
            :x="note.x"
            :y="note.y"
            text-anchor="middle"
            :class="note.className || 'svg-alert'"
          >
            {{ note.text }}
          </text>
        </svg>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2>五国游览与过境</h2>
        <span class="panel-tag">主方案 {{ planMeta.totalDays }} 天 · 跨境当日计入出发国</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>国家</th>
              <th>停留天数</th>
              <th>游览与过境</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in countrySummary" :key="c.id">
              <td>
                <span class="country-pill" :style="{ borderColor: c.color, color: c.color }">
                  {{ c.flag }} {{ c.name }}
                </span>
              </td>
              <td class="mono"><strong>{{ c.days }} 天</strong></td>
              <td class="poi-cross-cell">
                <p class="poi-cross-row">
                  <span class="poi-cross-tag">游览</span>{{ c.sightseeing }}
                </p>
                <p class="poi-cross-row">
                  <span class="poi-cross-tag">过境</span>{{ c.crossing }}
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="country-bars">
        <div
          v-for="c in countrySummary"
          :key="c.id + '-bar'"
          class="country-bar-seg"
          :style="{ width: (c.days / planMeta.totalDays * 100) + '%', backgroundColor: c.color }"
          :title="`${c.name} ${c.days}天`"
        >
          <span v-if="c.days >= 4">{{ c.name }} {{ c.days }}d</span>
        </div>
      </div>
    </section>

    <section class="two-col">
      <div class="panel">
        <div class="panel-header">
          <h2>计划核心原则</h2>
        </div>
        <ul class="bullet-list">
          <li v-for="(item, idx) in principles" :key="idx">{{ item }}</li>
        </ul>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2>机动时间与出发前提醒</h2>
        </div>
        <p
          v-for="(para, idx) in overviewFlexibility.paragraphs"
          :key="idx"
          class="body-text"
          :class="{ muted: idx === overviewFlexibility.paragraphs.length - 1 }"
        >
          {{ para }}
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  planMeta,
  planSummaryKpis,
  principles,
  overviewFlexibility,
  countrySummary
} from '../data/cyclingPlan'
import { buildMainRouteTopology, buildThMyEntryForkTopology } from '../data/routeTopology'
import RouteMapView from './RouteMapView.vue'

const mainTopo = buildMainRouteTopology()
const thMyFork = buildThMyEntryForkTopology()

/** @param {{ labelAbove?: boolean; subBelow?: boolean }} node */
function nodeLabelOffset(node) {
  if (node.labelAbove) {
    return { name: -12, sub: 2 }
  }
  if (node.subBelow) {
    return { name: 36, sub: 49 }
  }
  return { name: 18, sub: 31 }
}

/** 备方案：仅分叉段（劳保—沙湾前段与主图重合；呵叻起与主图泰国泳道重合） */
const altNodes = [
  { x: 180, y: 55, label: '沙湾拿吉', sub: 'D31–D32', color: '#b45309', core: true },
  { x: 300, y: 55, label: '穆达汉', sub: 'D32接驳/D33', color: '#b45309' },

  { x: 420, y: 55, label: '黎逸', sub: 'D33–D34', color: '#0e7490' },
  { x: 540, y: 55, label: '武里南', sub: 'D35–D36', color: '#0e7490' },
  { x: 660, y: 55, label: '呵叻', sub: 'D41↑主图', color: '#0e7490', core: true }
]
</script>

<style scoped>
.panel-alt {
  border-color: #cbd5e1;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 42%);
}

.diagram-intro {
  margin: 0 0 12px;
  padding: 0 4px;
  font-size: 14px;
  line-height: 1.55;
}

.branch-route-svg .line-merge {
  fill: none;
  stroke-width: 2;
}

.svg-fork-hint {
  font-size: 9px;
  font-weight: 600;
  fill: #9a3412;
}

.lane-bg {
  fill: #f8fafc;
  stroke: #e2e8f0;
  stroke-width: 1;
}

.lane-vn {
  fill: #f0fdfa;
}

.lane-la {
  fill: #fff7ed;
}

.lane-th {
  fill: #eff6ff;
}

.lane-my {
  fill: #f5f3ff;
}

.svg-lane {
  font-size: 10px;
  font-weight: 700;
  fill: #64748b;
  text-anchor: end;
}

.route-svg :deep(.svg-alert-ferry) {
  font-size: 10px;
  paint-order: stroke fill;
  stroke: #ffffff;
  stroke-width: 3px;
  stroke-linejoin: round;
}

.poi-cross-cell {
  font-size: 13px;
  line-height: 1.45;
  min-width: 280px;
}

.poi-cross-row {
  margin: 0 0 6px;
}

.poi-cross-row:last-child {
  margin-bottom: 0;
}

.poi-cross-tag {
  display: inline-block;
  margin-right: 6px;
  padding: 0 5px;
  font-size: 11px;
  font-weight: 600;
  color: #475569;
  background: #f1f5f9;
  border-radius: 4px;
  vertical-align: top;
}
</style>