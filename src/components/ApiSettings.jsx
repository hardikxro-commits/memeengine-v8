import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { FiX, FiExternalLink } from 'react-icons/fi'

export default function ApiSettings({ onClose }) {
  const { apiKey, model, updateApiKey, updateModel } = useApp()
  const [key, setKey] = useState(apiKey)
  const [modelVal, setModelVal] = useState(model)
  const [saved, setSaved] = useState(false)

  const models = [
    { id: 'meta/llama-3.3-70b-instruct', name: 'Llama 3.3 70B', desc: 'Best for humor + structure' },
    { id: 'mistral-small-4-119b-2603', name: 'Mistral Small 4', desc: 'Fast, punchy, concise' },
    { id: 'gemma-4-31b-it', name: 'Gemma 4 31B', desc: 'Lightweight, good quality' },
  ]

  const handleSave = () => {
    updateApiKey(key)
    updateModel(modelVal)
    setSaved(true)
    setTimeout(() => { setSaved(false); onClose() }, 1200)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="glass-card w-full max-w-md p-6 border border-white/10 animate-slide-up" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-meme text-2xl text-portal-green tracking-wide">⚙️ SETTINGS</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition">
            <FiX size={20} />
          </button>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-xs text-gray-400 font-mono mb-1.5 block uppercase tracking-wider">
              NVIDIA API Key
            </label>
            <input
              type="password"
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="nvapi-..."
              className="w-full bg-space-700 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-portal-green/50 transition"
            />
            <a
              href="https://build.nvidia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[10px] text-portal-cyan hover:text-portal-cyan mt-1.5"
            >
              <FiExternalLink size={10} /> Get free key at build.nvidia.com
            </a>
          </div>

          <div>
            <label className="text-xs text-gray-400 font-mono mb-1.5 block uppercase tracking-wider">
              AI Model
            </label>
            <div className="space-y-2">
              {models.map(m => (
                <button
                  key={m.id}
                  onClick={() => setModelVal(m.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl border transition text-sm ${
                    modelVal === m.id
                      ? 'border-portal-green/50 bg-portal-green/5 text-white'
                      : 'border-white/10 bg-space-700 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <div className="font-medium">{m.name}</div>
                  <div className="text-[10px] text-gray-600">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            className={`w-full font-meme text-sm py-3 rounded-xl tracking-wider transition ${
              saved
                ? 'bg-portal-green text-space-900'
                : 'bg-portal-green/10 border border-portal-green/30 text-portal-green hover:bg-portal-green/20'
            }`}
          >
            {saved ? '✓ SAVED' : 'SAVE SETTINGS'}
          </button>
        </div>
      </div>
    </div>
  )
}
