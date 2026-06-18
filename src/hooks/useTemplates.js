import { useState, useEffect, useCallback } from 'react'
import { getFallbackTemplates } from '../data/templates.js'

const CACHE_KEY = 'memeengine_templates_v3'

function filterValid(memes) {
  return memes.filter(m => m && m.id && m.name && m.url && m.box_count)
}

const fallback = getFallbackTemplates()
const initial = fallback.filter(m => m.w > 0 || m.id.length < 10)

export function useTemplates() {
  const [all, setAll] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      return cached ? filterValid(JSON.parse(cached)) : initial
    } catch { return initial }
  })
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    let cancelled = false
    fetch('https://api.imgflip.com/get_memes')
      .then(r => r.json())
      .then(data => {
        if (cancelled) return
        if (data?.success && data?.data?.memes) {
          const api = filterValid(data.data.memes)
          const merged = mergeTemplates(api, fallback)
          setAll(merged)
          try { localStorage.setItem(CACHE_KEY, JSON.stringify(merged)) } catch {}
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const filtered = search
    ? all.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    : all

  const getTemplateById = useCallback((idOrName) => {
    const byId = all.find(t => t.id === idOrName)
    if (byId) return byId
    return all.find(t => t.name.toLowerCase() === idOrName?.toLowerCase().trim()) || null
  }, [all])

  return {
    templates: filtered,
    allTemplates: all,
    loading,
    search,
    setSearch,
    getTemplateById,
  }
}

function mergeTemplates(api, fallback) {
  const map = new Map()
  for (const t of api) map.set(t.id, t)
  for (const t of fallback) if (!map.has(t.id)) map.set(t.id, t)
  return [...map.values()]
}
