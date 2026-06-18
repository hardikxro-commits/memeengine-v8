import { useEffect, useRef } from 'react'

export default function CosmicBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let stars = []
    let particles = []
    let portalRings = []
    let floatTexts = []

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: 0.01 + Math.random() * 0.03
      })
    }

    const colors = ['#39FF14', '#4FC3F7', '#E040FB', '#7C4DFF', '#39FF14']
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 1.5 + Math.random() * 3,
        alpha: 0.1 + Math.random() * 0.4,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -0.1 - Math.random() * 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
      })
    }

    const phrases = ['WUBBA LUBBA DUB DUB', 'I\'M PICKLE RICK', 'GET SCHWIFTY', 'GRASS... TASTES BAD', 'LICK LICK LICK MY BALLS', 'AND THAT\'S THE WAYYY THE NEWS GOES', 'HUEH HEUH HEUH', '*burp*', 'AI Generated Memes']
    for (let i = 0; i < 10; i++) {
      const p = phrases[i % phrases.length]
      floatTexts.push({
        text: p,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: 0.1 + Math.random() * 0.2,
        alpha: 0.02 + Math.random() * 0.04,
        size: 8 + Math.random() * 6,
      })
    }

    let time = 0

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const gradient = ctx.createRadialGradient(
        canvas.width * 0.5, canvas.height * 0.5, 0,
        canvas.width * 0.5, canvas.height * 0.5, canvas.width * 0.8
      )
      gradient.addColorStop(0, '#111')
      gradient.addColorStop(0.3, '#050505')
      gradient.addColorStop(1, '#000')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      stars.forEach(s => {
        s.alpha = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(time * s.speed + s.x))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.6})`
        ctx.fill()
      })

      for (let i = 0; i < 3; i++) {
        const cx = canvas.width * (0.3 + i * 0.2)
        const cy = canvas.height * (0.2 + Math.sin(time * 0.005 + i) * 0.1)
        const baseR = 80 + i * 30
        const rot = time * (0.02 + i * 0.01)

        ctx.beginPath()
        ctx.ellipse(cx, cy, baseR, baseR * 0.3, rot, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(57, 255, 20, ${0.08 + i * 0.03})`
        ctx.lineWidth = 1.5
        ctx.stroke()

        ctx.beginPath()
        ctx.ellipse(cx, cy, baseR * 0.3, baseR, rot, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(79, 195, 247, ${0.06 + i * 0.02})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      particles.forEach(p => {
        p.x += p.speedX
        p.y += p.speedY
        p.rotation += 0.01
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        const pulse = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(time * 0.03 + p.x * 0.01))
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.beginPath()
        ctx.arc(0, 0, p.size * pulse, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha * pulse * 0.6
        ctx.fill()
        ctx.globalAlpha = 1
        ctx.restore()
      })

      floatTexts.forEach(t => {
        t.y -= t.speed
        t.alpha += (0.03 - t.alpha) * 0.005
        if (t.y < -50) {
          t.y = canvas.height + 50
          t.x = Math.random() * canvas.width
          t.alpha = 0.02
        }
        ctx.font = `bold ${t.size}px Impact, sans-serif`
        ctx.fillStyle = `rgba(57, 255, 20, ${t.alpha})`
        ctx.textAlign = 'center'
        ctx.fillText(t.text, t.x, t.y)
      })

      time++
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: '#000' }}
    />
  )
}
