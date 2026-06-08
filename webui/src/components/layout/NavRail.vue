<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppContext } from '../../composables/useAppContext'
import { formatCompactNumber } from '../../utils/format'
import { navOrder } from '../../router'
import { actionAssets, navIcon as resolveNavIcon } from '../../assets'

const ctx = useAppContext()
const route = useRoute()

const navItems = computed(() => {
  const hints: Record<(typeof navOrder)[number], string> = {
    chat: '指挥频道',
    model: '智能核心',
    tokens: '算力资源',
    skills: '操作协议',
    tools: '站内子系统',
    team: '乘员档案',
    scheduler: '自动任务',
    configs: '系统配置',
    mcp: '远程通信',
    memory: '航行档案',
  }
  const labels: Record<(typeof navOrder)[number], string> = {
    chat: 'Chat',
    model: 'Model',
    tokens: 'Tokens',
    skills: 'Skills',
    tools: 'Tools',
    team: 'Team',
    scheduler: '自动任务',
    configs: '配置文件',
    mcp: 'MCP',
    memory: 'Memory',
  }
  return navOrder.map((name) => ({
    name,
    to: name === 'chat' ? '/chat' : `/${name}`,
    hint: hints[name],
    label: labels[name],
  }))
})

const counts = computed(() => ({
  providers: ctx.boot.value?.modelConfig?.providerOptions?.length || 0,
  tokens: ctx.boot.value?.memory?.tokenTotals?.total || 0,
  skills: ctx.boot.value?.skills?.length || 0,
  tools: ctx.boot.value?.tools?.length || 0,
}))

const current = computed(() => ctx.boot.value?.modelConfig?.current)
const statusIcon = computed(() => {
  if (ctx.busy.value) return actionAssets.statusBusy
  if (ctx.status.value === 'error') return actionAssets.statusError
  return actionAssets.statusOnline
})
</script>

<template>
  <aside class="nav-rail">
    <div class="brand-panel">
      <div class="brand-main">
        <div class="brand-orb">
          <span class="moss-core" aria-label="MOSS online"><i></i></span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="brand-title">MOSS</p>
          <p class="brand-subtitle">SPACE STATION CORE</p>
          <p class="brand-diagnostic">550W // CENTRAL NODE</p>
        </div>
      </div>
      <div class="brand-model-row">
        <p
          class="brand-provider-pill truncate"
          :title="`${current?.provider || ''} / ${current?.model || ''}`"
        >
          {{ current?.entryLabel || current?.entryName || `${current?.provider || 'provider'} / ${current?.model || 'model'}` }}
        </p>
      </div>
    </div>

    <div class="rail-status">
      <span class="status-pill">
        <img class="status-icon" :src="statusIcon" alt="" width="16" height="16" />
        {{ ctx.runtimeText() }}
      </span>
      <span class="mini-code">single context</span>
    </div>

    <div class="rail-metrics" aria-label="Agent resources">
      <div class="metric"><strong>{{ counts.providers }}</strong><span>Models</span></div>
      <div class="metric"><strong>{{ formatCompactNumber(counts.tokens) }}</strong><span>Tokens</span></div>
      <div class="metric"><strong>{{ counts.skills }}</strong><span>Skills</span></div>
      <div class="metric"><strong>{{ counts.tools }}</strong><span>Tools</span></div>
    </div>

    <nav class="rail-actions" aria-label="Primary navigation">
      <router-link
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="rail-action"
        :class="{ active: route.name === item.name }"
      >
        <img
          :src="resolveNavIcon(item.name, route.name === item.name)"
          :alt="item.name"
          class="nav-icon"
          width="32"
          height="32"
        />
        <div class="nav-label">
          <span>{{ item.label }}</span>
          <small>{{ item.hint }}</small>
        </div>
      </router-link>
    </nav>

    <div class="rail-footer">
      <button class="tool-button wide asset-button primary-action rail-clear-button" @click="ctx.clearChat()">
        <img class="action-icon" :src="actionAssets.clear" alt="" width="20" height="20" />
        <span>清空当前屏幕</span>
      </button>
      <p>清空只影响网页显示，不会删除运行期记忆。</p>
    </div>
  </aside>
</template>
