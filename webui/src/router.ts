import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/chat' },
  {
    path: '/chat',
    name: 'chat',
    component: () => import('./views/ChatView.vue'),
    meta: { label: 'Chat', hint: '指挥频道' },
  },
  {
    path: '/model',
    name: 'model',
    component: () => import('./views/ModelView.vue'),
    meta: { label: 'Model', hint: '智能核心' },
  },
  {
    path: '/tokens',
    name: 'tokens',
    component: () => import('./views/TokensView.vue'),
    meta: { label: 'Tokens', hint: '算力资源' },
  },
  {
    path: '/skills/:name?',
    name: 'skills',
    component: () => import('./views/SkillsView.vue'),
    meta: { label: 'Skills', hint: '操作协议' },
  },
  {
    path: '/tools',
    name: 'tools',
    component: () => import('./views/ToolsView.vue'),
    meta: { label: 'Tools', hint: '站内子系统' },
  },
  {
    path: '/team',
    name: 'team',
    component: () => import('./views/TeamView.vue'),
    meta: { label: 'Team', hint: '乘员档案' },
  },
  {
    path: '/scheduler',
    name: 'scheduler',
    component: () => import('./views/SchedulerView.vue'),
    meta: { label: '自动任务', hint: '自动任务' },
  },
  {
    path: '/configs',
    name: 'configs',
    component: () => import('./views/ConfigsView.vue'),
    meta: { label: '配置文件', hint: '配置文件' },
  },
  {
    path: '/mcp',
    name: 'mcp',
    component: () => import('./views/McpView.vue'),
    meta: { label: 'MCP', hint: '远程通信' },
  },
  {
    path: '/memory',
    name: 'memory',
    component: () => import('./views/MemoryView.vue'),
    meta: { label: 'Memory', hint: '航行档案' },
  },
  { path: '/:pathMatch(.*)*', redirect: '/chat' },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

export const navOrder = ['chat', 'model', 'tokens', 'skills', 'tools', 'team', 'scheduler', 'configs', 'mcp', 'memory'] as const
export type NavRouteName = (typeof navOrder)[number]
