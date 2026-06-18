export default function MemeInsights({ meme }) {
  if (!meme) return null

  const scores = meme.scores || {}
  const avg = scores.relatability
    ? Math.round((scores.relatability + scores.surprise + scores.brevity + scores.shareability) / 4)
    : null

  const insights = [
    { label: 'Internet Brain Rot', value: Math.min(100, (scores.surprise || 5) * 10 + Math.random() * 20), color: '#FF006E' },
    { label: 'Virality Potential', value: (scores.shareability || 5) * 10, color: '#00FF88' },
    { label: 'Relatability', value: (scores.relatability || 5) * 10, color: '#00E5FF' },
    { label: 'Dad Joke Risk', value: Math.max(0, 30 - (scores.surprise || 5) * 5), color: '#FF8A00' },
  ]

  return (
    <div className="relative z-10 py-4">
      <div className="max-w-2xl mx-auto px-4">
        <div className="glass-card p-4 border border-white/5">
          <h3 className="font-meme text-sm text-portal-green tracking-wide mb-3">
            MEME INSIGHTS
          </h3>

          <div className="space-y-2">
            {insights.map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-white font-mono">{Math.round(item.value)}%</span>
                </div>
                <div className="h-1.5 bg-space-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${Math.min(100, item.value)}%`,
                      background: item.color,
                      boxShadow: `0 0 8px ${item.color}66`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {avg && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-gray-600 font-mono">overall score:</span>
              <span className="text-sm font-bold text-portal-green">{avg}/10</span>
              <span className="text-[10px] text-gray-700">
                {avg >= 8 ? '🏆 would go viral' : avg >= 6 ? '👍 decent' : avg >= 4 ? '🤷 mid' : '💀 delete'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
