import { useApp } from '../context/AppContext'

const REMIXES = [
  { label: 'Make it funnier', prompt: 'make this funnier, punch up the punchline' },
  { label: 'Make it darker', prompt: 'make this darker and more cynical' },
  { label: 'Make it more relatable', prompt: 'make this painfully relatable to everyone' },
  { label: 'Make it more absurd', prompt: 'increase the chaos, make it more absurd' },
  { label: 'Make it Gen Z', prompt: 'rewrite this in Gen Z brainrot language' },
  { label: 'Make it wholesome', prompt: 'rewrite this as something heartwarming' },
  { label: 'Make it corporate', prompt: 'rewrite this in corporate buzzword language' },
  { label: 'Make it programmer humor', prompt: 'rewrite this as a programming joke' },
]

export default function RemixButtons({ onRemix, loading }) {
  const { triggerRemix } = useApp()

  return (
    <div className="relative z-10 py-4">
      <div className="max-w-2xl mx-auto px-4">
        <div className="glass-card p-4 border border-white/5">
          <h3 className="font-meme text-sm text-portal-green tracking-wide mb-3">
            REMIX
          </h3>
          <div className="flex flex-wrap gap-2">
            {REMIXES.map(remix => (
              <button
                key={remix.label}
                onClick={() => { triggerRemix(); onRemix(remix.prompt) }}
                disabled={loading}
                className="text-xs bg-white/5 hover:bg-portal-green/10 text-gray-400 hover:text-portal-green border border-white/10 hover:border-portal-green/30 rounded-full px-3 py-1.5 transition disabled:opacity-50"
              >
                {remix.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
