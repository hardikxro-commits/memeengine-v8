import { useRef, useEffect, useState, useCallback } from 'react'
import { renderMeme } from '../utils/canvas'

export default function MemeCanvas({ memeData, positions, onPositionChange, onRender, doodleMode, onDoodleStroke }) {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const dragRef = useRef(null)
  const drawRef = useRef(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [naturalSize, setNaturalSize] = useState(null)
  const [dragging, setDragging] = useState(null)

  const isBlank = memeData?.templateUrl === '__blank__'

  useEffect(() => {
    if (!memeData?.templateUrl && !isBlank) {
      setNaturalSize(null)
      setError(null)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    renderMeme(canvasRef.current, memeData)
      .then(url => {
        if (cancelled) return
        setLoading(false)
        const c = canvasRef.current
        setNaturalSize({ w: c.width, h: c.height })
        onRender?.(url)
      })
      .catch(err => {
        if (cancelled) return
        setError(err.message || 'Failed to render')
        setLoading(false)
      })
    return () => { cancelled = true }
  }, [memeData, positions, onRender])

  const getCanvasPoint = useCallback((e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    }
  }, [])

  const handleMouseDown = useCallback((e) => {
    if (doodleMode) {
      const pt = getCanvasPoint(e)
      drawRef.current = {
        points: [pt],
        color: doodleMode.color || '#000000',
        size: doodleMode.size || 3,
        eraser: doodleMode.tool === 'eraser',
      }
      onDoodleStroke?.('start', null)
      return
    }
    const target = e.target.dataset?.boxId
    if (!target) return
    e.preventDefault()
    const rect = containerRef.current.getBoundingClientRect()
    dragRef.current = {
      boxId: target,
      startX: e.clientX,
      startY: e.clientY,
      startPctX: positions[target].x,
      startPctY: positions[target].y,
      contW: rect.width,
      contH: rect.height,
    }
    setDragging(target)
  }, [positions, doodleMode, getCanvasPoint, onDoodleStroke])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (drawRef.current) {
        const pt = getCanvasPoint(e)
        drawRef.current.points.push(pt)
        const c = canvasRef.current
        const ctx = c.getContext('2d')
        const pts = drawRef.current.points
        const last = pts[pts.length - 1]
        const prev = pts[pts.length - 2]
        ctx.beginPath()
        if (drawRef.current.eraser) ctx.globalCompositeOperation = 'destination-out'
        ctx.strokeStyle = drawRef.current.color
        ctx.lineWidth = (drawRef.current.size || 3) * (c.width / 800)
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.moveTo(prev.x * c.width, prev.y * c.height)
        ctx.lineTo(last.x * c.width, last.y * c.height)
        ctx.stroke()
        if (drawRef.current.eraser) ctx.globalCompositeOperation = 'source-over'
        return
      }
      if (!dragRef.current) return
      const { boxId, startX, startY, startPctX, startPctY, contW, contH } = dragRef.current
      const dx = e.clientX - startX
      const dy = e.clientY - startY
      const pctX = Math.max(0, Math.min(100, startPctX + (dx / contW) * 100))
      const pctY = Math.max(0, Math.min(100, startPctY + (dy / contH) * 100))
      onPositionChange(boxId, pctX, pctY)
    }
    const handleMouseUp = () => {
      if (drawRef.current) {
        onDoodleStroke?.('end', drawRef.current)
        drawRef.current = null
        return
      }
      dragRef.current = null
      setDragging(null)
    }
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [onPositionChange, doodleMode, getCanvasPoint, onDoodleStroke])

  if (!memeData?.templateUrl && !isBlank) {
    return (
      <div className="aspect-[4/3] rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl mb-2 opacity-20">🎭</div>
          <p className="text-sm text-gray-700 font-mono">Select a template to start</p>
        </div>
      </div>
    )
  }

  const textBoxes = ['top', 'middle', 'bottom'].filter(k => memeData[k])

  return (
    <div ref={containerRef} className="relative inline-block w-full">
      {loading && (
        <div className="absolute inset-0 z-20 rounded-xl bg-space-900/50 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-portal-green border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      {error && (
        <div className="aspect-[4/3] rounded-xl border border-portal-pink/20 bg-white/[0.02] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl mb-2">🌀</div>
            <p className="text-sm text-portal-pink font-mono">{error}</p>
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className={`w-full rounded-xl border border-white/10 shadow-lg shadow-portal-green/5 ${
          doodleMode ? 'cursor-crosshair' : 'cursor-default'
        }`}
        onMouseDown={handleMouseDown}
      />
      {!doodleMode && textBoxes.map(key => {
        const pos = positions?.[key]
        if (!pos) return null
        const isActive = dragging === key
        return (
          <div
              key={key}
              data-box-id={key}
              onMouseDown={e => {
                if (doodleMode) return
                e.preventDefault()
                const rect = containerRef.current.getBoundingClientRect()
                dragRef.current = {
                  boxId: key,
                  startX: e.clientX,
                  startY: e.clientY,
                  startPctX: positions[key].x,
                  startPctY: positions[key].y,
                  contW: rect.width,
                  contH: rect.height,
                }
                setDragging(key)
              }}
              className={`absolute cursor-move select-none transition-shadow ${
                isActive ? 'z-10' : 'z-0'
              }`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, 0)',
                minWidth: '40px',
                minHeight: '24px',
                pointerEvents: doodleMode ? 'none' : 'auto',
              }}
            >
              <div
                className={`px-1.5 py-0.5 text-xs font-mono whitespace-nowrap rounded transition-all ${
                  isActive
                    ? 'bg-portal-green/15 text-portal-green shadow-lg shadow-portal-green/10'
                    : 'text-transparent hover:bg-white/[0.04] hover:shadow-inner'
                }`}
              >
                {memeData[key]}
              </div>
            </div>
        )
      })}
      {doodleMode && (
        <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-space-900/80 backdrop-blur-sm border border-portal-green/20 text-[9px] font-mono text-portal-green">
          <span className="w-2 h-2 rounded-full bg-portal-green animate-pulse" />
          Draw mode
        </div>
      )}
    </div>
  )
}
