import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { MEME_IDEAS, LOADING_MESSAGES } from '../config/humorEngine'

const PLACEHOLDERS = [
  "My boss scheduled another meeting...",
  "I said one more episode...",
  "I opened VS Code for one bug...",
  "My gym motivation disappeared...",
  "I texted 'you too' to the waiter...",
  "When the code works but I don't know why...",
  "Me pretending to be productive...",
  "My bank account vs my dreams...",
  "I have 5% battery and 30 minutes left...",
  "When they say 'we need to talk'...",
]

export default function PromptInput({ onGenerate, loading }) {
  const { selectedType } = useApp()
  const [prompt, setPrompt] = useState('')
  const [placeholder, setPlaceholder] = useState(PLACEHOLDERS[0])
  const [message, setMessage] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholder(PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)])
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (loading) {
      setMessage(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)])
      const interval = setInterval(() => {
        setMessage(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)])
      }, 2500)
      return () => clearInterval(interval)
    } else {
      setMessage('')
    }
  }, [loading])

  const handleIdea = (key) => {
    const idea = MEME_IDEAS[key]
    if (idea) setPrompt(idea.prompt)
  }

  const handleSubmit = () => {
    if (prompt.trim() && !loading) onGenerate(prompt.trim())
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <section className="relative z-10 py-6">
      <div className="max-w-3xl mx-auto px-4">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-3">
            <label className="font-meme text-lg text-portal-green tracking-wide">
              YOUR PROMPT
            </label>
            <span className={`text-xs font-mono ${prompt.length > 180 ? 'text-portal-pink' : 'text-gray-600'}`}>
              {prompt.length}/200
            </span>
          </div>

          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value.slice(0, 200))}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={3}
            disabled={loading}
            className="w-full bg-space-700/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 resize-none focus:outline-none focus:border-portal-green/50 focus:portal-glow transition text-sm leading-relaxed disabled:opacity-50"
          />

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={handleSubmit}
              disabled={!prompt.trim() || loading}
              className={`
                flex-1 font-meme text-lg py-3 px-6 rounded-xl tracking-wider transition-all duration-300
                ${!prompt.trim() || loading
                  ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                  : 'bg-portal-green text-space-900 hover:portal-pulse active:scale-95'
                }
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-space-900 border-t-transparent rounded-full animate-spin" />
                  {message}
                </span>
              ) : (
                '⚡ GENERATE MEME'
              )}
            </button>
          </div>

          <div className="mt-4">
            <div className="text-xs text-gray-500 mb-2 font-mono uppercase tracking-wider">
              Quick Ideas:
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(MEME_IDEAS).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => handleIdea(key)}
                  disabled={loading}
                  className="text-xs bg-white/5 hover:bg-portal-green/10 text-gray-400 hover:text-portal-green border border-white/10 hover:border-portal-green/30 rounded-full px-3 py-1.5 transition disabled:opacity-50"
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
