import { useApp } from '../context/AppContext'
import { FiX } from 'react-icons/fi'

export default function AchievementPopup() {
  const { showAchievement, setShowAchievement } = useApp()

  if (!showAchievement) return null

  return (
    <div className="fixed top-20 right-4 z-[200] animate-slide-up">
      <div className="glass-card p-4 border border-portal-green/30 portal-glow max-w-xs" style={{ background: 'rgba(6, 8, 24, 0.95)' }}>
        <button
          onClick={() => setShowAchievement(null)}
          className="absolute top-2 right-2 text-gray-600 hover:text-white transition"
        >
          <FiX size={14} />
        </button>
        <div className="text-3xl mb-2 glitch-text">{showAchievement.icon}</div>
        <div className="font-meme text-sm text-portal-green tracking-wide mb-1 glitch-text">
          NEW ACHIEVEMENT UNLOCKED
        </div>
        <div className="font-bold text-white text-sm">{showAchievement.name}</div>
        <div className="text-xs text-gray-500 mt-1">{showAchievement.desc}</div>
        <div className="mt-2 h-px bg-gradient-to-r from-portal-green/0 via-portal-green/30 to-transparent" />
        <div className="text-[10px] text-portal-green/40 font-mono mt-1 glitch-text">
          TRANSMISSION RECEIVED
        </div>
      </div>
    </div>
  )
}
