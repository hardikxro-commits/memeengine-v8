const KEYS = {
  API_KEY: 'meme_machine_api_key',
  MODEL: 'meme_machine_model',
  HISTORY: 'meme_machine_history',
  FAVORITES: 'meme_machine_favorites',
  ACHIEVEMENTS: 'meme_machine_achievements',
  MEME_COUNT: 'meme_machine_count',
  TYPE_COUNTS: 'meme_machine_type_counts',
  SESSION_START: 'meme_machine_session_start',
  TOTAL_REMIXES: 'meme_machine_remixes',
  SETTINGS: 'meme_machine_settings',
}

export function getApiKey() {
  return localStorage.getItem(KEYS.API_KEY) || ''
}

export function setApiKey(key) {
  localStorage.setItem(KEYS.API_KEY, key)
}

export function getModel() {
  return localStorage.getItem(KEYS.MODEL) || 'meta/llama-3.3-70b-instruct'
}

export function setModel(model) {
  localStorage.setItem(KEYS.MODEL, model)
}

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.HISTORY) || '[]')
  } catch { return [] }
}

export function addToHistory(meme) {
  const history = getHistory()
  history.unshift({ ...meme, id: Date.now(), timestamp: new Date().toISOString() })
  localStorage.setItem(KEYS.HISTORY, JSON.stringify(history.slice(0, 100)))
}

export function clearHistory() {
  localStorage.setItem(KEYS.HISTORY, '[]')
}

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.FAVORITES) || '[]')
  } catch { return [] }
}

export function toggleFavorite(memeId) {
  const favs = getFavorites()
  const idx = favs.indexOf(memeId)
  if (idx > -1) favs.splice(idx, 1)
  else favs.push(memeId)
  localStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs))
  return favs.includes(memeId)
}

export function isFavorite(memeId) {
  return getFavorites().includes(memeId)
}

export function getAchievements() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.ACHIEVEMENTS) || '[]')
  } catch { return [] }
}

export function unlockAchievement(id) {
  const unlocked = getAchievements()
  if (!unlocked.includes(id)) {
    unlocked.push(id)
    localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(unlocked))
    return true
  }
  return false
}

export function incrementMemeCount(type) {
  const count = parseInt(localStorage.getItem(KEYS.MEME_COUNT) || '0') + 1
  localStorage.setItem(KEYS.MEME_COUNT, count.toString())

  const typeCounts = JSON.parse(localStorage.getItem(KEYS.TYPE_COUNTS) || '{}')
  typeCounts[type] = (typeCounts[type] || 0) + 1
  localStorage.setItem(KEYS.TYPE_COUNTS, JSON.stringify(typeCounts))

  return count
}

export function getMemeCount() {
  return parseInt(localStorage.getItem(KEYS.MEME_COUNT) || '0')
}

export function getTypeCounts() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.TYPE_COUNTS) || '{}')
  } catch { return {} }
}

export function incrementRemixCount() {
  const count = parseInt(localStorage.getItem(KEYS.TOTAL_REMIXES) || '0') + 1
  localStorage.setItem(KEYS.TOTAL_REMIXES, count.toString())
  return count
}

export function getSessionStart() {
  let start = localStorage.getItem(KEYS.SESSION_START)
  if (!start) {
    start = Date.now().toString()
    localStorage.setItem(KEYS.SESSION_START, start)
  }
  return parseInt(start)
}

export function getSettings() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.SETTINGS) || '{"sound":false,"chaos":50,"relatability":50,"creativity":50}')
  } catch {
    return { sound: false, chaos: 50, relatability: 50, creativity: 50 }
  }
}

export function saveSettings(settings) {
  localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings))
}

export function getTypesUsed() {
  return Object.keys(getTypeCounts()).length
}
