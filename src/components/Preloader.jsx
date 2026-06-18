import { useEffect, useRef, useState } from 'react'

const QUOTES = [
  "WUBBA LUBBA DUB DUB!",
  "I'M PICKLE RICK!",
  "GET SCHWIFTY!",
  "GRASS... TASTES BAD",
  "AND THAT'S THE WAYYY THE NEWS GOES",
  "LICK LICK LICK MY BALLS",
  "HUEH HEUH HEUH",
  "SHOW ME WHAT YOU GOT",
  "AIDS! AIDS! AIDS!",
  "I'M MR. MEESEEKS!",
  "LOOK AT ME!",
  "EXISTENCE IS PAIN",
  "OOH WEE!",
  "RICKLARITY? NEVER HEARD OF IT",
  "NOTHING YOU DO MATTERS",
]

export default function Preloader({ loading }) {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)
  const startRef = useRef(Date.now())
  const [quote, setQuote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)])
    }, 1200)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let raf
    const animate = () => {
      const elapsed = Date.now() - startRef.current
      const pct = Math.min(elapsed / 3000, 1)
      setProgress(pct)
      if (pct < 1) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (!loading) {
      const elapsed = Date.now() - startRef.current
      const remaining = Math.max(0, 3000 - elapsed)
      const t = setTimeout(() => {
        setFading(true)
        setTimeout(() => setVisible(false), 800)
      }, remaining)
      return () => clearTimeout(t)
    }
  }, [loading])

  if (!visible) return null

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-800 ${
      fading ? 'opacity-0' : 'opacity-100'
    }`} style={{ background: '#000' }}>
      <div className="portal-ring mb-10 scale-[1.8]" style={{ animation: 'portalSpin 6s linear infinite' }} />
      <div className="mt-12 flex items-center gap-4 mb-6">
        <div className="w-2 h-2 rounded-full bg-portal-green animate-ping" style={{ animationDuration: '1.5s' }} />
        <span className="text-xs font-mono text-gray-600 tracking-[0.25em] uppercase">Loading</span>
        <div className="w-2 h-2 rounded-full bg-portal-cyan animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.5s' }} />
        <div className="w-2 h-2 rounded-full bg-portal-pink animate-ping" style={{ animationDuration: '1.5s', animationDelay: '1s' }} />
      </div>

      <div className="w-56 h-1.5 rounded-full bg-white/5 overflow-hidden mb-6">
        <div
          className="h-full rounded-full transition-none"
          style={{
            width: `${progress * 100}%`,
            background: 'linear-gradient(90deg, #39FF14, #4FC3F7, #E040FB)',
            boxShadow: '0 0 12px #39FF1488, 0 0 24px #39FF1444',
          }}
        />
      </div>

      <div className="h-8 flex items-center justify-center">
        <div key={quote} className="text-lg font-meme text-portal-green tracking-wider animate-pulse" style={{ animationDuration: '2s' }}>
          {quote}
        </div>
      </div>

      <div className="mt-10 flex gap-8 text-[10px] font-mono text-gray-800">
        <span className="text-portal-green/30">{'< / >'}</span>
        <span className="text-portal-cyan/30">v8.0</span>
        <span className="text-portal-pink/30">// LOAD</span>
      </div>
    </div>
  )
}
