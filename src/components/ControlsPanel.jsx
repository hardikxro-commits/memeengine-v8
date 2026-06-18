import { useState, useCallback, useRef, useEffect } from 'react'
import { FiDownload, FiTrash2, FiRefreshCw } from 'react-icons/fi'

export default function ControlsPanel({
  selectedTemplate,
  onClear,
  onDownload,
  dataUrl,
  onResetStyles,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handlePng = useCallback(() => {
    setMenuOpen(false)
    onDownload?.('png')
  }, [onDownload])

  const handleJpeg = useCallback(() => {
    setMenuOpen(false)
    onDownload?.('jpeg')
  }, [onDownload])

  const handlePngMax = useCallback(() => {
    setMenuOpen(false)
    onDownload?.('png')
  }, [onDownload])

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        onClick={onClear}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20 transition"
      >
        <FiTrash2 size={13} />
        Clear
      </button>

      <button
        onClick={onResetStyles}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border border-white/10 text-gray-400 hover:text-gray-200 hover:border-white/20 transition"
      >
        <FiRefreshCw size={13} />
        Reset
      </button>

      <div className="flex-1" />

      <div ref={menuRef} className="relative">
        <button
          onClick={() => setMenuOpen(p => !p)}
          disabled={!dataUrl}
          className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-mono font-bold transition ${
            dataUrl
              ? 'bg-portal-green/20 text-portal-green border border-portal-green/30 hover:bg-portal-green/30 hover:shadow-lg hover:shadow-portal-green/10'
              : 'bg-white/5 text-gray-700 border border-white/10 cursor-not-allowed'
          }`}
        >
          <FiDownload size={14} />
          DOWNLOAD
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5" className="ml-0.5">
            <path d="M1 3l3 3 3-3"/>
          </svg>
        </button>

        {menuOpen && dataUrl && (
          <div className="absolute bottom-full right-0 mb-1 min-w-[160px] rounded-xl border border-white/10 bg-space-900/95 backdrop-blur-xl shadow-xl overflow-hidden">
            <button
              onClick={handlePng}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-mono text-gray-300 hover:text-portal-green hover:bg-white/5 transition text-left"
            >
              <span className="text-[9px] text-gray-600 w-8 shrink-0">PNG</span>
              <div>
                <div className="text-[11px]">Max Resolution</div>
                <div className="text-[8px] text-gray-700">Lossless, largest file</div>
              </div>
            </button>
            <div className="border-t border-white/5" />
            <button
              onClick={handleJpeg}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-mono text-gray-300 hover:text-portal-green hover:bg-white/5 transition text-left"
            >
              <span className="text-[9px] text-gray-600 w-8 shrink-0">JPG</span>
              <div>
                <div className="text-[11px]">High Quality</div>
                <div className="text-[8px] text-gray-700">Smaller file, 95% quality</div>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
