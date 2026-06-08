const techIcon = (body: string, active = false) => {
  const stroke = active ? '#5ee7ff' : '#79a9d8'
  const accent = active ? '#2f8cff' : '#3477b9'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><rect x="3" y="3" width="42" height="42" rx="12" fill="${accent}" fill-opacity="${active ? '.16' : '.07'}" stroke="${stroke}" stroke-opacity="${active ? '.9' : '.42'}"/><g stroke="${stroke}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const glyphs = {
  attach: '<path d="M17 25l9-9a6 6 0 018 8L21 37a9 9 0 01-13-13l13-13"/><path d="M15 29l13-13a3 3 0 014 4L19 33a5 5 0 01-7-7l12-12"/>',
  chat: '<path d="M12 14h24v17H22l-7 6v-6h-3z"/><path d="M18 21h12M18 26h8"/>',
  model: '<circle cx="24" cy="24" r="8"/><path d="M24 9v5m0 20v5M9 24h5m20 0h5M13.5 13.5l4 4m13 13l4 4m0-21l-4 4m-13 13l-4 4"/>',
  tokens: '<path d="M14 15h20v18H14z"/><path d="M10 20H7v9h3m28-9h3v9h-3M20 15v18m8-18v18"/>',
  skills: '<path d="M13 32l7-7 5 5-7 7H13zM24 13l3 6 7 3-7 3-3 7-3-7-7-3 7-3z"/>',
  tools: '<path d="M14 34l10-10m4-12a8 8 0 00-9 10L9 32l7 7 10-10a8 8 0 0010-9l-5 5-5-2-2-5z"/>',
  team: '<circle cx="18" cy="19" r="5"/><circle cx="31" cy="17" r="4"/><path d="M9 36c1-7 5-10 10-10s9 3 10 10m-3-9c6 0 10 3 11 9"/>',
  scheduler: '<circle cx="24" cy="25" r="13"/><path d="M24 17v9l6 4M17 8h14"/>',
  configs: '<path d="M14 14h20M14 24h20M14 34h20"/><circle cx="21" cy="14" r="3"/><circle cx="29" cy="24" r="3"/><circle cx="19" cy="34" r="3"/>',
  mcp: '<path d="M12 17l12-7 12 7v14l-12 7-12-7zM12 17l12 7 12-7M24 24v14"/>',
  memory: '<path d="M13 12h20v24H13zM18 8v8m12-8v8M18 22h12m-12 6h9"/>',
  clear: '<path d="M15 16h18l-2 22H17zM12 12h24M20 12V8h8v4M21 21v10m6-10v10"/>',
  copy: '<path d="M18 14h18v22H18zM12 30V8h18"/>',
  new: '<path d="M24 13v22M13 24h22"/>',
  refresh: '<path d="M35 18a13 13 0 10-1 14M35 18v-8m0 8h-8"/>',
  save: '<path d="M12 10h21l5 5v23H12zM18 10v10h13V10M18 38V27h14v11"/>',
  send: '<path d="M9 10l31 14L9 38l5-12 16-2-16-2z"/>',
  down: '<path d="M16 20l8 8 8-8"/>',
  shield: '<path d="M24 9l13 5v9c0 8-5 13-13 17-8-4-13-9-13-17v-9zM18 24l4 4 8-9"/>',
  auto: '<path d="M26 8L14 27h9l-1 13 12-20h-9z"/>',
  plan: '<path d="M14 11h20v27H14zM19 18h10m-10 6h10m-10 6h7"/>',
  file: '<path d="M15 9h13l7 7v23H15zM28 9v8h7M20 24h10m-10 6h10"/>',
  image: '<path d="M11 12h26v24H11zM16 31l7-8 5 5 4-4 5 7M29 19h.1"/>',
  vision: '<path d="M7 24s6-10 17-10 17 10 17 10-6 10-17 10S7 24 7 24z"/><circle cx="24" cy="24" r="5"/>',
  check: '<path d="M13 25l7 7 15-17"/>',
  error: '<circle cx="24" cy="24" r="13"/><path d="M20 20l8 8m0-8l-8 8"/>',
  read: '<path d="M10 13h12c4 0 6 2 6 6v19c0-4-2-6-6-6H10zM38 13H26m12 0v19H26"/>',
  edit: '<path d="M12 35l3-9 17-17 7 7-17 17zM14 34l8-1"/>',
  search: '<circle cx="22" cy="22" r="10"/><path d="M29 29l9 9"/>',
  terminal: '<path d="M11 13h26v24H11zM16 20l5 5-5 5m9 0h7"/>',
  todo: '<path d="M17 13h20v24H17zM10 17l2 2 4-5m-6 14l2 2 4-5M22 19h9m-9 10h9"/>',
  web: '<circle cx="24" cy="24" r="14"/><path d="M10 24h28M24 10c5 5 5 23 0 28m0-28c-5 5-5 23 0 28"/>',
}

const icon = (name: keyof typeof glyphs, active = false) => techIcon(glyphs[name], active)
const bareIcon = (name: keyof typeof glyphs, active = false) => {
  const stroke = active ? '#5ee7ff' : '#79a9d8'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><g stroke="${stroke}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</g></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const brandFavicon = new URL('../../assets/brand/favicon.ico', import.meta.url).href
const brandLogoMark = icon('model', true)
const brandLogoSeal = icon('model', true)
const brandOgCover = new URL('../../assets/brand/og-cover.png', import.meta.url).href

const actionClear = icon('clear')
const actionCopy = icon('copy')
const actionNew = icon('new')
const actionRefresh = icon('refresh')
const actionSave = icon('save')
const actionAttach = bareIcon('attach', true)
const actionSend = bareIcon('send', true)
const caretDown = icon('down')
const modeAskBeforeEdit = icon('shield')
const modeAuto = icon('auto', true)
const modePlan = icon('plan')
const statusBusy = icon('refresh', true)
const statusError = icon('error', true)
const statusOnline = icon('check', true)

const avatarAssistant = icon('model', true)
const avatarEunuch = icon('team')
const avatarSubagent = icon('model')

const attachmentFile = icon('file')
const attachmentImage = icon('image')
const attachmentMarkdown = icon('plan')
const attachmentPdf = icon('file')
const attachmentText = icon('file')

const emptyMemory = icon('memory', true)
const emptySkills = icon('skills', true)
const emptyTools = icon('tools', true)
const emptyWelcome = icon('model', true)

const modelText = icon('chat')
const modelTestFail = icon('error', true)
const modelTestOk = icon('check', true)
const modelVision = icon('vision')

const navChat = icon('chat')
const navChatActive = icon('chat', true)
const navModel = icon('model')
const navModelActive = icon('model', true)
const navTokens = icon('tokens')
const navTokensActive = icon('tokens', true)
const navSkills = icon('skills')
const navSkillsActive = icon('skills', true)
const navTools = icon('tools')
const navToolsActive = icon('tools', true)
const navTeam = icon('team')
const navTeamActive = icon('team', true)
const navScheduler = icon('scheduler')
const navSchedulerActive = icon('scheduler', true)
const navConfigs = icon('configs')
const navConfigsActive = icon('configs', true)
const navMcp = icon('mcp')
const navMcpActive = icon('mcp', true)
const navMemory = icon('memory')
const navMemoryActive = icon('memory', true)

const toolDefault = icon('tools')
const toolEdit = icon('edit')
const toolGlob = icon('search')
const toolGrep = icon('search')
const toolRead = icon('read')
const toolShell = icon('terminal')
const toolSkill = icon('skills')
const toolSubagent = icon('team')
const toolTodo = icon('todo')
const toolWeb = icon('web')
const toolWrite = icon('edit')

export const brandAssets = {
  favicon: brandFavicon,
  logoMark: brandLogoMark,
  logoSeal: brandLogoSeal,
  ogCover: brandOgCover,
}

export const actionAssets = {
  attach: actionAttach,
  clear: actionClear,
  copy: actionCopy,
  new: actionNew,
  refresh: actionRefresh,
  save: actionSave,
  send: actionSend,
  caretDown,
  modeAskBeforeEdit,
  modeAuto,
  modePlan,
  statusBusy,
  statusError,
  statusOnline,
}

export const avatarAssets = {
  assistant: avatarAssistant,
  eunuch: avatarEunuch,
  subagent: avatarSubagent,
}

export const attachmentAssets = {
  file: attachmentFile,
  image: attachmentImage,
  markdown: attachmentMarkdown,
  pdf: attachmentPdf,
  text: attachmentText,
}

export const emptyAssets = {
  memory: emptyMemory,
  skills: emptySkills,
  tools: emptyTools,
  welcome: emptyWelcome,
}

export const modelAssets = {
  text: modelText,
  testFail: modelTestFail,
  testOk: modelTestOk,
  vision: modelVision,
}

export const navAssets = {
  chat: navChat,
  chatActive: navChatActive,
  model: navModel,
  modelActive: navModelActive,
  tokens: navTokens,
  tokensActive: navTokensActive,
  skills: navSkills,
  skillsActive: navSkillsActive,
  tools: navTools,
  toolsActive: navToolsActive,
  team: navTeam,
  teamActive: navTeamActive,
  scheduler: navScheduler,
  schedulerActive: navSchedulerActive,
  configs: navConfigs,
  configsActive: navConfigsActive,
  mcp: navMcp,
  mcpActive: navMcpActive,
  memory: navMemory,
  memoryActive: navMemoryActive,
}

export const toolAssets = {
  default: toolDefault,
  edit: toolEdit,
  glob: toolGlob,
  grep: toolGrep,
  read: toolRead,
  shell: toolShell,
  skill: toolSkill,
  subagent: toolSubagent,
  todo: toolTodo,
  web: toolWeb,
  write: toolWrite,
}

export function navIcon(name: string, active: boolean) {
  const key = `${name}${active ? 'Active' : ''}` as keyof typeof navAssets
  return navAssets[key] || navAssets.chat
}

export function toolIcon(name: string) {
  const lower = name.toLowerCase()
  if (lower.includes('dispatch') || lower.includes('subagent')) return toolAssets.subagent
  if (lower.includes('team') || lower.includes('teammate') || lower.includes('broadcast')) return toolAssets.subagent
  if (lower.includes('todo')) return toolAssets.todo
  if (lower.includes('grep')) return toolAssets.grep
  if (lower.includes('glob')) return toolAssets.glob
  if (lower.includes('read')) return toolAssets.read
  if (lower.includes('write')) return toolAssets.write
  if (lower.includes('edit')) return toolAssets.edit
  if (lower.includes('skill')) return toolAssets.skill
  if (lower.includes('web') || lower.includes('fetch')) return toolAssets.web
  if (lower.includes('run') || lower.includes('command') || lower.includes('shell')) return toolAssets.shell
  return toolAssets.default
}

export function attachmentIcon(kind: string, mime?: string, name?: string) {
  const lowerMime = (mime || '').toLowerCase()
  const lowerName = (name || '').toLowerCase()
  if (kind === 'image' || lowerMime.startsWith('image/')) return attachmentAssets.image
  if (lowerMime === 'application/pdf' || lowerName.endsWith('.pdf')) return attachmentAssets.pdf
  if (
    lowerMime.includes('markdown') ||
    lowerName.endsWith('.md') ||
    lowerName.endsWith('.markdown') ||
    lowerName.endsWith('.mdx')
  ) return attachmentAssets.markdown
  if (
    kind === 'text' ||
    lowerMime.startsWith('text/') ||
    lowerMime.includes('json') ||
    lowerName.endsWith('.json') ||
    lowerName.endsWith('.csv') ||
    lowerName.endsWith('.txt')
  ) return attachmentAssets.text
  return attachmentAssets.file
}
