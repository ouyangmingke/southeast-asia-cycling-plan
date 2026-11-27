<template>
  <div class="view-stack">
    <section class="panel alert-banner">
      <h2>跨境与特殊转场执行原则</h2>
      <p>
        上方为<strong>主方案</strong>跨境（含泰马主序 D59）；下方为<strong>老挝备方案</strong>与<strong>泰马 B1/B2</strong>支线，与主序互斥、定一项即可。
        可勾选的出发前核验统一在<strong>后勤与清单</strong>；本页只写背景与执行要点。
      </p>
    </section>

    <section>
      <h2 class="crossing-section-title">五国主方案跨境节点</h2>
      <div class="cards-grid">
        <article
          v-for="node in crossingNodesGeneral"
          :key="node.id"
          class="panel node-card"
          :class="{ 'node-card-thmy-main': node.id === 'node-5' }"
        >
          <NodeCardBody :node="node" />
        </article>
      </div>
    </section>

    <section class="crossing-thmy-block crossing-thmy-alt">
      <h2 class="crossing-section-title">老挝出境 · 备方案 B（第二友谊桥）</h2>
      <p class="crossing-section-lead">
        与上列「万象 — 廊开（主方案）」互斥；改走穆达汉泰湾备线时启用。逐日见「老挝-泰国支线」。
      </p>
      <div class="cards-grid cards-grid-single">
        <article v-if="crossingNodeLaThBackup" class="panel node-card">
          <NodeCardBody :node="crossingNodeLaThBackup" />
        </article>
      </div>
    </section>

    <section class="crossing-thmy-block crossing-thmy-alt">
      <h2 class="crossing-section-title">泰马入境 · 支线 B1（沙敦陆路）</h2>
      <p class="crossing-section-lead">绕开合艾；未定案。逐日拆解见「逐日行程 → 泰马 B1」。</p>
      <div class="cards-grid cards-grid-single">
        <article
          v-for="node in thMyB1Nodes"
          :key="node.id"
          class="panel node-card node-card-thmy-b1"
        >
          <NodeCardBody :node="node" />
        </article>
      </div>
    </section>

    <section class="crossing-thmy-block crossing-thmy-alt">
      <h2 class="crossing-section-title">泰马入境 · 支线 B2（沙敦海路）</h2>
      <p class="crossing-section-lead">Thammalang — 兰卡威 — 瓜拉玻璃市；比 A 多约 1 日。逐日见「泰马 B2」。</p>
      <div class="cards-grid cards-grid-single">
        <article
          v-for="node in thMyB2Nodes"
          :key="node.id"
          class="panel node-card node-card-thmy-b2"
        >
          <NodeCardBody :node="node" />
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  crossingNodesGeneral,
  crossingNodeLaThBackup,
  crossingNodesThMyAlt
} from '../data/cyclingPlan'
import NodeCardBody from './NodeCardBody.vue'

const thMyB1Nodes = computed(() => crossingNodesThMyAlt.filter((n) => n.id === 'node-5b'))
const thMyB2Nodes = computed(() => crossingNodesThMyAlt.filter((n) => n.id === 'node-5c'))
</script>