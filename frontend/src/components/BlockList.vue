<template>
  <div class="block-list">
    <!-- 顶部标题栏 -->
    <header class="header">
      <h1 class="title">区块链可视化网站</h1>
      <div class="current-node">
        <span class="label">当前节点：</span>
        <span class="p2p-port">P2P {{ currentNode.p2pPort || '--' }}</span>
        <span class="status" :class="{ online: currentNode.connected }">
          <span class="dot"></span>{{ currentNode.connected ? '已连接' : '未连接' }}
        </span>
      </div>
    </header>

    <!-- 可用节点栏 -->
    <section class="node-bar">
      <span class="node-bar-label">可用节点：</span>
      <div class="node-tags">
        <div
          v-for="(node, index) in nodes"
          :key="node.base"
          class="node-tag"
          :class="{ active: index === currentIndex }"
          @click="selectNode(index)"
        >
          <div class="node-port">节点 {{ node.p2pPort || '--' }}</div>
          <div class="node-count">{{ node.blockCount || 0 }} 区块</div>
        </div>
      </div>
      <button class="btn" @click="refreshNodes">刷新节点</button>
    </section>

    <!-- 操作行 -->
    <section class="action-bar">
      <button class="btn primary" @click="refreshBlocks">刷新区块链</button>
      <label class="auto-refresh">
        <input type="checkbox" v-model="autoRefresh" />
        shuaxin
      </label>
    </section>

    <!-- 区块卡片列表 -->
    <section class="blocks">
      <template v-for="(block, index) in currentNode.blocks" :key="block.hash + index">
        <div class="block-card">
          <div class="block-header">
            <span class="block-index">{{ block.index }}</span>
            <span class="block-time">{{ formatTime(block.timestamp) }}</span>
          </div>
          <div class="block-body">
            <div class="field">
              <span class="field-label">Hash:</span>
              <span class="field-value hash">{{ block.hash }}</span>
            </div>
            <div class="field">
              <span class="field-label">Prev Hash:</span>
              <span class="field-value hash">{{ block.previousHash }}</span>
            </div>
            <div class="field">
              <span class="field-label">Data:</span>
              <span class="field-value data">{{ block.data }}</span>
            </div>
            <div class="field">
              <span class="field-label">Nonce:</span>
              <span class="field-value">{{ block.nonce }}</span>
            </div>
          </div>
        </div>
        <div v-if="index < currentNode.blocks.length - 1" class="arrow">▼</div>
      </template>
      <div v-if="!currentNode.blocks.length" class="empty">暂无区块数据</div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import axios from 'axios'
import dayjs from 'dayjs'

// 后端两个节点的 API 地址（对应后端 api 3001 / 3002）
const nodeBases = ['http://localhost:3001', 'http://localhost:3002']

const nodes = ref([])
const currentIndex = ref(0)
const autoRefresh = ref(true)
let timer = null

const currentNode = computed(() => nodes.value[currentIndex.value] || {
  base: '',
  p2pPort: null,
  blockCount: 0,
  blocks: [],
  connected: false
})

function formatTime(timestamp) {
  return timestamp ? dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss') : '--'
}

async function fetchNode(base) {
  const node = { base, p2pPort: null, blockCount: 0, blocks: [], connected: false }
  try {
    const info = await axios.get(`${base}/nodeinfo`)
    node.p2pPort = info.data.p2pPort
    node.blockCount = info.data.blockCount
    node.connected = true
  } catch (err) {
    node.connected = false
  }
  try {
    const res = await axios.get(`${base}/blocks`)
    node.blocks = res.data || []
    node.blockCount = node.blocks.length
  } catch (err) {
    node.blocks = []
  }
  return node
}

async function refreshNodes() {
  nodes.value = await Promise.all(nodeBases.map(fetchNode))
}

async function refreshBlocks() {
  if (!currentNode.value.base) return
  try {
    const res = await axios.get(`${currentNode.value.base}/blocks`)
    currentNode.value.blocks = res.data || []
    currentNode.value.blockCount = currentNode.value.blocks.length
  } catch (err) {
    currentNode.value.blocks = []
  }
}

function selectNode(index) {
  currentIndex.value = index
  refreshBlocks()
}

function setupTimer() {
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    if (autoRefresh.value) refreshNodes()
  }, 3000)
}

onMounted(async () => {
  await refreshNodes()
  setupTimer()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.block-list {
  max-width: 860px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title {
  font-size: 22px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.current-node {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #6b7280;
}

.p2p-port {
  color: #3b82f6;
  font-weight: 600;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #6b7280;
}

.status .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #9ca3af;
  display: inline-block;
}

.status.online .dot {
  background: #22c55e;
}

.node-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  margin-bottom: 16px;
}

.node-bar-label {
  font-size: 14px;
  color: #6b7280;
}

.node-tags {
  display: flex;
  gap: 10px;
  flex: 1;
}

.node-tag {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 8px 16px;
  cursor: pointer;
  background: #f9fafb;
  transition: all 0.2s;
}

.node-tag.active {
  background: #6366f1;
  border-color: #6366f1;
  color: #fff;
}

.node-port {
  font-size: 14px;
  font-weight: 600;
}

.node-count {
  font-size: 12px;
  opacity: 0.8;
}

.action-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.btn {
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
  background: #fff;
  color: #374151;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.btn.primary {
  background: #3b82f6;
  color: #fff;
}

.auto-refresh {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
}

.blocks {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.block-card {
  width: 100%;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.block-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 12px 20px;
}

.block-index {
  font-size: 18px;
  font-weight: 700;
}

.block-time {
  font-size: 13px;
  opacity: 0.9;
}

.block-body {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.field {
  display: flex;
  gap: 10px;
  font-size: 14px;
}

.field-label {
  color: #6b7280;
  min-width: 90px;
}

.field-value {
  color: #1f2937;
  word-break: break-all;
}

.field-value.hash {
  color: #e67e22;
}

.field-value.data {
  font-weight: 600;
}

.arrow {
  color: #f5b301;
  font-size: 16px;
  margin: 6px 0;
}

.empty {
  color: #9ca3af;
  padding: 40px 0;
}
</style>
