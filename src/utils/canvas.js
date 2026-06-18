const DEFAULTS = {
  top: { fontSize: 48, color: '#FFFFFF', stroke: '#000000', strokeWidth: 4, font: 'Impact' },
  middle: { fontSize: 36, color: '#FFFFFF', stroke: '#000000', strokeWidth: 4, font: 'Impact' },
  bottom: { fontSize: 48, color: '#FFFFFF', stroke: '#000000', strokeWidth: 4, font: 'Impact' },
}

function fitText(ctx, text, maxWidth, fontSize) {
  let size = fontSize
  ctx.font = `bold ${size}px Impact, Bebas Neue, sans-serif`
  while (ctx.measureText(text).width > maxWidth && size > 16) {
    size -= 2
    ctx.font = `bold ${size}px Impact, Bebas Neue, sans-serif`
  }
  return size
}

function wrapText(ctx, text, maxWidth) {
  if (!text) return []
  const words = text.split(' ')
  const lines = []
  let current = ''
  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

function needsProxy(url) {
  try {
    const u = new URL(url)
    return !u.hostname.endsWith('i.imgflip.com') && !u.hostname.endsWith('memegen.link')
  } catch { return true }
}
function drawText(ctx, text, pos, maxWidth, canvasW, canvasH, style) {
  if (!text) return
  const s = {
    ...DEFAULTS.top,
    ...style,
    fontSize: Math.max(12, Math.min(120, Number(style?.fontSize) || DEFAULTS.top.fontSize)),
  }
  const px = (pos.x / 100) * canvasW
  const py = (pos.y / 100) * canvasH

  const lines = wrapText(ctx, text.toUpperCase(), maxWidth)
  if (lines.length === 0) return

  const fontSize = fitText(ctx, lines[0], maxWidth, s.fontSize)
  ctx.font = `bold ${fontSize}px ${s.font}, Impact, Bebas Neue, sans-serif`
  ctx.textAlign = s.align || 'center'
  ctx.textBaseline = 'top'
  ctx.strokeStyle = s.stroke
  ctx.lineWidth = s.strokeWidth
  ctx.lineJoin = 'round'
  ctx.fillStyle = s.color

  const lineHeight = fontSize + 6

  lines.forEach((line, i) => {
    let x = px
    if (ctx.textAlign === 'left') x = canvasW * 0.05
    else if (ctx.textAlign === 'right') x = canvasW * 0.95
    const y = py + i * lineHeight
    ctx.strokeText(line, x, y)
    ctx.fillText(line, x, y)
  })
}

export function estimateTextBounds(text, maxWidth, style) {
  if (!text) return null
  const fontSize = style?.fontSize || 48
  const lineHeight = fontSize + 6
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.font = `bold ${fontSize}px ${style?.font || 'Impact'}, Impact, Bebas Neue, sans-serif`
  const lines = wrapText(ctx, text.toUpperCase(), maxWidth)
  return {
    width: maxWidth,
    height: lines.length * lineHeight,
    lines: lines.length,
    fontSize,
    lineHeight,
  }
}

const BLANK_SIZE = 800

export async function renderMeme(canvas, memeData) {
  const { templateUrl, top, middle, bottom, styles, positions, bgColor } = memeData
  const ctx = canvas.getContext('2d')

  if (!templateUrl || templateUrl === '__blank__') {
    canvas.width = BLANK_SIZE
    canvas.height = BLANK_SIZE
    ctx.fillStyle = bgColor || '#FFFFFF'
    ctx.fillRect(0, 0, BLANK_SIZE, BLANK_SIZE)
  } else {
    const fallbackUrl = 'https://i.imgflip.com/30b1gx.jpg'
    const rawUrl = templateUrl || fallbackUrl
    const url = needsProxy(rawUrl) ? `/api/image?url=${encodeURIComponent(rawUrl)}` : rawUrl
    const img = await new Promise((resolve, reject) => {
      const image = new Image()
      image.crossOrigin = 'anonymous'
      image.onload = () => resolve(image)
      image.onerror = () => reject(new Error('Failed to load template image'))
      image.src = url
    })
    canvas.width = img.width
    canvas.height = img.height
    ctx.drawImage(img, 0, 0)
  }

  const cw = canvas.width
  const ch = canvas.height
  const maxWidth = cw * 0.9
  const defPos = positions || { top: {x:50,y:2}, middle: {x:50,y:45}, bottom: {x:50,y:82} }

  if (top) drawText(ctx, top, defPos.top || {x:50,y:2}, maxWidth, cw, ch, styles?.top)
  if (middle) drawText(ctx, middle, defPos.middle || {x:50,y:45}, maxWidth, cw, ch, styles?.middle)
  if (bottom) drawText(ctx, bottom, defPos.bottom || {x:50,y:82}, maxWidth, cw, ch, styles?.bottom)

  const doodles = memeData.doodles
  if (doodles?.length) {
    for (const stroke of doodles) {
      ctx.beginPath()
      ctx.strokeStyle = stroke.color || '#000000'
      ctx.lineWidth = (stroke.size || 3) * (cw / 800)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      if (stroke.eraser) ctx.globalCompositeOperation = 'destination-out'
      for (let i = 0; i < stroke.points.length; i++) {
        const x = stroke.points[i].x * cw
        const y = stroke.points[i].y * ch
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      if (stroke.eraser) ctx.globalCompositeOperation = 'source-over'
    }
  }

  try { return canvas.toDataURL('image/png') }
  catch { throw new Error('Could not render meme. Canvas export failed.') }
}

export function downloadMeme(dataUrl, filename = 'meme.png') {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export function canvasToBlob(canvas, type = 'image/png', quality = 1) {
  return new Promise((resolve) => {
    canvas.toBlob(blob => resolve(blob), type, quality)
  })
}

export async function downloadMaxRes(canvas, name = 'meme', format = 'png') {
  const isPng = format === 'png'
  const type = isPng ? 'image/png' : 'image/jpeg'
  const quality = isPng ? undefined : 0.95
  const blob = await canvasToBlob(canvas, type, quality)
  if (!blob) throw new Error('Failed to encode image')
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.download = `${name}.${format}`
  link.href = url
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}
