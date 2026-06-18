import { useRef, useEffect, useState } from 'react'
import { renderMeme, downloadMeme } from '../utils/canvas'

export default function MemePreview({ meme }) {
  const canvasRef = useRef(null)
  const [dataUrl, setDataUrl] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!meme) { setDataUrl(null); setError(null); return }
    setError(null)

    const canvas = document.createElement('canvas')
    renderMeme(canvas, meme)
      .then(url => { setDataUrl(url); setError(null) })
      .catch(err => {
        setError('Portal malfunction. Could not render meme.')
        setDataUrl(null)
      })
  }, [meme])

  if (!meme && !error) return null

  const canRender = meme?.type === 'image_macro' || meme?.type === 'dank' || meme?.type === 'wholesome'

  return (
    <section className="relative z-10 py-6">
      <div className="max-w-2xl mx-auto px-4">
        <div className="glass-card p-4 animate-slide-up">
          {error && (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">🌀</div>
              <p className="text-gray-400 text-sm">{error}</p>
            </div>
          )}

          {meme?.type === 'text_post' && meme.text && (
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-portal-green/20 flex items-center justify-center text-portal-green font-bold text-sm">
                  RM
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Rick's Portal</div>
                  <div className="text-xs text-gray-600">@ricks_meme_portal</div>
                </div>
              </div>
              <p className="text-lg leading-relaxed text-gray-200">{meme.text}</p>
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                <span>💬 42</span>
                <span>🔄 128</span>
                <span>❤️ {meme.scores?.shareability || 8}K</span>
              </div>
              {meme.vibe && (
                <div className="mt-3 text-xs text-gray-600 font-mono">vibe: {meme.vibe}</div>
              )}
            </div>
          )}

          {(meme?.type === 'image_macro' || meme?.type === 'dank' || meme?.type === 'wholesome') && (
            <div className="relative">
              {dataUrl ? (
                <img
                  src={dataUrl}
                  alt="Generated meme"
                  className="w-full rounded-xl border border-white/10 animate-fade-in"
                />
              ) : (
                <div className="bg-space-700 rounded-xl h-[400px] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-10 h-10 border-2 border-portal-green border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                    <p className="text-sm text-gray-600 font-mono">Opening portal...</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {meme.scores && (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {Object.entries(meme.scores).map(([key, val]) => (
                <div key={key} className="text-center bg-white/5 rounded-lg p-2 border border-white/5">
                  <div className="text-[10px] text-gray-600 font-mono uppercase">{key}</div>
                  <div className="text-sm font-bold text-portal-green">{val}/10</div>
                </div>
              ))}
            </div>
          )}

          {dataUrl && (
            <button
              onClick={() => downloadMeme(dataUrl)}
              className="mt-4 w-full font-meme text-sm py-2.5 px-6 rounded-xl tracking-wider border border-portal-green/30 text-portal-green hover:bg-portal-green/10 transition"
            >
              💾 DOWNLOAD MEME
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
