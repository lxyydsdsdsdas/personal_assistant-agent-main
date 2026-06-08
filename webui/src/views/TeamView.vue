<script setup lang="ts">
import { useAppContext } from '../composables/useAppContext'
import TeamPanel from '../components/panels/TeamPanel.vue'
import { actionAssets } from '../assets'

const ctx = useAppContext()
</script>

<template>
  <section class="main-view">
    <header class="view-head">
      <div class="min-w-0">
        <h1>乘员档案 · Agent Team</h1>
        <p>MOSS 调度，乘员执行，通信记录留痕</p>
      </div>
      <button class="tool-button asset-button refresh-action" title="刷新" @click="ctx.refreshAll()">
        <img class="action-icon" :src="actionAssets.refresh" alt="" width="26" height="26" />
        <span>刷新</span>
      </button>
    </header>
    <div class="view-body view-body-fill">
      <TeamPanel />
    </div>
  </section>
</template>
