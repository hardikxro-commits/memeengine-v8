import { useState, useCallback, useRef } from 'react'
import { MEME_TYPES } from '../config/humorEngine'

export function useNVIDIA() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)
  const abortRef = useRef(null)

  const generate = useCallback(async ({ model = 'meta/llama-3.3-70b-instruct', memeType, prompt, templates = '', getTemplateById }) => {
    if (!prompt.trim()) {
      setError('Enter a prompt first.')
      return null
    }

    setLoading(true)
    setError(null)
    setResult(null)

    if (abortRef.current) abortRef.current.abort()
    abortRef.current = new AbortController()

    const typeConfig = MEME_TYPES.find(t => t.id === memeType)
    if (!typeConfig) {
      setError('Unknown meme type.')
      setLoading(false)
      return null
    }

    const systemPrompt = typeConfig.systemPrompt.replace('{TEMPLATES}', templates || '')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: abortRef.current.signal,
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: prompt }
          ],
          temperature: typeConfig.temp,
          top_p: 0.9,
          max_tokens: typeConfig.maxTokens,
        }),
      })

      if (!res.ok) {
        if (res.status === 402) {
          setError('Out of NVIDIA credits. Request more at build.nvidia.com.')
        } else if (res.status === 429) {
          setError('Too fast! The portal needs 2 seconds to recharge.')
        } else {
          setError('The internet dropped the punchline. Try again.')
        }
        return null
      }

      const data = await res.json()
      const content = data.choices?.[0]?.message?.content
      if (!content) {
        setError('AI returned nothing. The void ate your meme.')
        return null
      }

      let parsed
      try {
        const cleaned = content.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim()
        parsed = JSON.parse(cleaned)
      } catch {
        parsed = { type: memeType, raw: content, top: content, bottom: '' }
      }

      if (getTemplateById && parsed.template) {
        const tmpl = getTemplateById(parsed.template)
        if (tmpl) parsed.templateUrl = tmpl.url
      }

      const meme = { ...parsed, memeType, userPrompt: prompt }
      setResult(meme)
      return meme
    } catch (err) {
      if (err.name === 'AbortError') {
        setError(null)
        return null
      }
      setError('The internet dropped the punchline. Try again.')
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const cancel = useCallback(() => {
    if (abortRef.current) abortRef.current.abort()
    setLoading(false)
  }, [])

  return { generate, cancel, loading, error, result, setResult, setError }
}
