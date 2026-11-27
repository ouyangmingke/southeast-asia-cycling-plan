<template>
  <div class="node-card-inner">
    <div class="node-head">
      <div>
        <span class="mono node-day">{{ node.day }}</span>
        <h3>{{ node.route }}</h3>
      </div>
      <span class="priority-badge" :class="priorityClass(node.priority)">
        优先级：{{ node.priority }}
      </span>
    </div>

    <div class="node-cat">{{ node.category }}</div>
    <p class="body-text">{{ node.summary }}</p>

    <p v-if="node.checks?.length" class="node-checks-ref">
      出发前 {{ node.checks.length }} 项核验已并入「后勤与清单」（本节点：{{ node.route }}）。
    </p>
  </div>
</template>

<script setup>
defineProps({
  node: {
    type: Object,
    required: true
  }
})

const priorityClass = (p) => {
  if (p === '极高') return 'p-critical'
  if (p === '高') return 'p-high'
  return 'p-medium'
}
</script>