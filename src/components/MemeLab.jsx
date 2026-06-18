import { useApp } from '../context/AppContext'
import { FiSliders } from 'react-icons/fi'
import { useState } from 'react'

export default function MemeLab() {
  const { settings, updateSettings } = useApp()
  const [open, setOpen] = useState(false)

  const sliders = [
    { key: 'chaos', label: 'Chaos', min: 0, max: 100, steps: ['Safe', 'Funny', 'Chaotic', 'Unhinged'] },
    { key: 'relatability', label: 'Relatability', min: 0, max: 100, steps: ['Normal Human', 'Chronically Online'] },
    { key: 'creativity', label: 'Creativity', min: 0, max: 100, steps: ['Conservative', 'Experimental'] },
  ]

  const getStepLabel = (key, val) => {
    const slider = sliders.find(s => s.key === key)
    if (!slider) return ''
    const idx = Math.floor((val / 100) * slider.steps.length)
    return slider.steps[Math.min(idx, slider.steps.length - 1)]
  }

  return (
    <div className="relative z-10 py-4">
      <div className="max-w-3xl mx-auto px-4">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-portal-green transition glass-card p-3 border border-white/5 w-full"
        >
          <FiSliders size={16} />
          <span className="font-meme text-sm tracking-wide">MEME LAB</span>
          <span className="text-xs text-gray-700 ml-auto">{open ? '▲' : '▼'}</span>
        </button>

        {open && (
          <div className="mt-2 glass-card p-4 border border-white/5 space-y-4 animate-slide-up">
            {sliders.map(slider => (
              <div key={slider.key}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{slider.label}</span>
                  <span className="text-portal-green font-mono">{getStepLabel(slider.key, settings[slider.key] || 50)}</span>
                </div>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  value={settings[slider.key] || 50}
                  onChange={e => updateSettings({ ...settings, [slider.key]: parseInt(e.target.value) })}
                  className="w-full h-1.5 bg-space-700 rounded-full appearance-none cursor-pointer accent-portal-green"
                  style={{
                    background: `linear-gradient(to right, #00FF88 ${settings[slider.key]}%, #1a1a2e ${settings[slider.key]}%)`,
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
