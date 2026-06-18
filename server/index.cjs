require('dotenv').config()
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY
const NVIDIA_BASE = 'https://integrate.api.nvidia.com/v1'

app.get('/api/image', async (req, res) => {
  const { url } = req.query
  if (!url) return res.status(400).json({ error: 'Missing url parameter' })

  try {
    const response = await fetch(url)
    const buffer = await response.arrayBuffer()
    const contentType = response.headers.get('content-type') || 'image/jpeg'
    res.set('Access-Control-Allow-Origin', '*')
    res.set('Content-Type', contentType)
    res.send(Buffer.from(buffer))
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.post('/api/generate', async (req, res) => {
  const { model, messages, temperature, top_p, max_tokens } = req.body

  try {
    const response = await fetch(`${NVIDIA_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NVIDIA_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model, messages, temperature, top_p, max_tokens, stream: false }),
    })

    if (!response.ok) {
      const errText = await response.text()
      return res.status(response.status).json({ error: errText })
    }

    const data = await response.json()
    res.json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

if (!NVIDIA_API_KEY) {
  console.error('ERROR: NVIDIA_API_KEY environment variable is not set.')
  console.error('Create a .env file with: NVIDIA_API_KEY=nvapi-your-key')
  console.error('Or set it in your environment.')
  process.exit(1)
}

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Meme Machine proxy running on http://localhost:${PORT}`)
})
