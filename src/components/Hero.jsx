export default function Hero() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-portal-green/10 mb-6" style={{ background: '#000' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-60px] right-[-60px] w-40 h-40 rounded-full border border-portal-green/10" />
        <div className="absolute top-[-40px] right-[-40px] w-32 h-32 rounded-full border border-portal-cyan/10" />
        <div className="absolute bottom-[-80px] left-[-80px] w-48 h-48 rounded-full border border-portal-pink/5" />
        <div className="absolute top-1/2 left-1/4 w-px h-32 bg-gradient-to-b from-portal-green/0 via-portal-green/10 to-portal-green/0" />
        <div className="absolute top-1/3 right-1/4 w-px h-24 bg-gradient-to-b from-portal-pink/0 via-portal-pink/10 to-portal-pink/0" />
      </div>

      <div className="relative px-6 py-8 md:py-12 md:px-10 flex items-center gap-6 md:gap-10">
        <div className="shrink-0">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-portal-green/30 flex items-center justify-center" style={{ animation: 'portalSpin 8s linear infinite' }}>
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-portal-cyan/30 flex items-center justify-center" style={{ animation: 'portalSpin 6s linear infinite reverse' }}>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-portal-pink/30" style={{ animation: 'portalSpin 4s linear infinite' }} />
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-xl md:text-3xl font-meme text-portal-green tracking-wider">
              MEMEENGINE V8
            </h1>
            <span className="text-[10px] font-mono text-gray-700 border border-portal-green/10 rounded px-2 py-0.5 hidden sm:inline">
              manual mode
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs md:text-sm font-mono text-gray-600">
            <span>1680 templates</span>
            <span className="text-gray-800">|</span>
            <span>no AI required</span>
            <span className="text-gray-800 hidden sm:inline">|</span>
            <span className="hidden sm:inline text-portal-green/50">*burp*</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-portal-green/30 bg-white/5 flex items-center justify-center text-[10px] font-bold text-portal-green relative z-10">
              R
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-portal-cyan/30 bg-white/5 flex items-center justify-center text-[10px] font-bold text-portal-cyan">
              M
            </div>
          </div>
          <div className="text-[10px] font-mono text-gray-600 leading-tight">
            <div>Rick</div>
            <div className="text-portal-cyan">Morty</div>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-portal-green/20 to-transparent" />
    </div>
  )
}
