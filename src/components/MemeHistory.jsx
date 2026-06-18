import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi'

export default function MemeHistory() {
  const { history, clearHistory, refreshHistory } = useApp()
  const [expanded, setExpanded] = useState(false)

  if (history.length === 0) return null

  return (
    <section className="relative z-10 py-6">
      <div className="max-w-3xl mx-auto px-4">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between glass-card p-4 border border-white/5 hover:border-white/10 transition"
        >
          <div className="flex items-center gap-2">
            <span className="font-meme text-sm text-portal-green tracking-wide">HISTORY</span>
            <span className="text-xs text-gray-600 font-mono">({history.length})</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); clearHistory(); refreshHistory() }}
              className="text-xs text-gray-600 hover:text-portal-pink transition p-1"
              title="Clear history"
            >
              <FiTrash2 size={14} />
            </button>
            {expanded ? <FiChevronUp className="text-gray-500" /> : <FiChevronDown className="text-gray-500" />}
          </div>
        </button>

        {expanded && (
          <div className="mt-2 space-y-2 max-h-96 overflow-y-auto">
            {history.map(meme => (
              <div key={meme.id} className="glass-card p-3 border border-white/5 animate-slide-up">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs">{MEME_ICONS[meme.memeType] || '📄'}</span>
                    <span className="text-xs text-gray-400 font-mono">{meme.memeType || meme.type}</span>
                    <span className="text-[10px] text-gray-700">{meme.userPrompt?.slice(0, 40)}...</span>
                  </div>
                  <span className="text-[10px] text-gray-700 font-mono">
                    {new Date(meme.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                {meme.scores && (
                  <div className="mt-1 flex gap-2 text-[10px] text-gray-600 font-mono">
                    {Object.entries(meme.scores).map(([k, v]) => (
                      <span key={k}>{k}: {v}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

const MEME_ICONS = {
  image_macro: '🖼️',
  video: '🎬',
  reaction: '😱',
  gif: '🎞️',
  text_post: '📝',
  dank: '🔥',
  wholesome: '💖',
}
