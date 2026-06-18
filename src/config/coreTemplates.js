const ALL = [
  { id: '87743020', name: 'Two Buttons', boxes: 3, url: 'https://i.imgflip.com/1g8my4.jpg', desc: 'person sweating over two buttons, choosing between options', humor: 8, types: ['image_macro', 'dank', 'memeig'] },
  { id: '112126428', name: 'Distracted Boyfriend', boxes: 3, url: 'https://i.imgflip.com/1ur9b0.jpg', desc: 'man checks out another woman while girlfriend stares disapprovingly', humor: 7, types: ['image_macro', 'dank', 'uncrustamemes', 'memeig'] },
  { id: '188390779', name: 'Woman Yelling At Cat', boxes: 2, url: 'https://i.imgflip.com/345v97.jpg', desc: 'woman yelling at confused cat sitting at dinner table', humor: 8, types: ['image_macro', 'dank', 'darkhumour'] },
  { id: '252600902', name: 'Always Has Been', boxes: 2, url: 'https://i.imgflip.com/46e43q.png', desc: 'astronaut aiming gun at back of another astronaut', humor: 8, types: ['image_macro', 'dank', 'darkhumour', 'uncrustamemes'] },
  { id: '55311130', name: 'This Is Fine', boxes: 2, url: 'https://i.imgflip.com/wxica.jpg', desc: 'dog in burning room saying everything is fine', humor: 9, types: ['image_macro', 'dank', 'darkhumour'] },
  { id: '129242436', name: 'Change My Mind', boxes: 2, url: 'https://i.imgflip.com/24y43o.jpg', desc: 'Steven Crowder sitting at table with sign, debate setup', humor: 7, types: ['image_macro', 'uncrustamemes', 'memeig', 'darkhumour'] },
  { id: '155067746', name: 'Surprised Pikachu', boxes: 3, url: 'https://i.imgflip.com/2kbn1e.jpg', desc: 'Pikachu with shocked surprised face, three panels', humor: 8, types: ['image_macro', 'dank', 'memeig'] },
  { id: '27813981', name: 'Hide the Pain Harold', boxes: 2, url: 'https://i.imgflip.com/gk5el.jpg', desc: 'stock photo man forcing a pained smile through sadness', humor: 8, types: ['image_macro', 'memeig', 'darkhumour'] },
  { id: '93895088', name: 'Expanding Brain', boxes: 4, url: 'https://i.imgflip.com/1jwhww.jpg', desc: 'four brains growing larger with galaxy-brain ideas', humor: 7, types: ['image_macro', 'dank', 'uncrustamemes', 'memeig'] },
  { id: '131940431', name: "Gru's Plan", boxes: 4, url: 'https://i.imgflip.com/26jxvz.jpg', desc: 'Gru from Despicable Me with four-panel evolving plan', humor: 8, types: ['image_macro', 'dank', 'uncrustamemes', 'darkhumour'] },
  { id: '4087833', name: 'Waiting Skeleton', boxes: 2, url: 'https://i.imgflip.com/2fm6x.jpg', desc: 'skeleton sitting against wall waiting patiently', humor: 7, types: ['image_macro', 'dank', 'memeig'] },
  { id: '61544', name: 'Success Kid', boxes: 2, url: 'https://i.imgflip.com/1bhk.jpg', desc: 'baby clenching fist in triumph and determination', humor: 7, types: ['image_macro', 'wholesome', 'memeig'] },
  { id: '61579', name: 'One Does Not Simply', boxes: 2, url: 'https://i.imgflip.com/1bij.jpg', desc: 'Boromir from LOTR saying one does not simply', humor: 7, types: ['image_macro', 'memeig', 'nostalgia', 'uncrustamemes'] },
  { id: '101470', name: 'Ancient Aliens', boxes: 2, url: 'https://i.imgflip.com/26am.jpg', desc: 'Ancient Aliens guy with hand on chin, questioning', humor: 7, types: ['image_macro', 'dank', 'uncrustamemes', 'memeig'] },
  { id: '61520', name: 'Futurama Fry', boxes: 2, url: 'https://i.imgflip.com/1bgw.jpg', desc: 'Fry from Futurama squinting with suspicion', humor: 8, types: ['image_macro', 'dank', 'darkhumour'] },
  { id: '80707627', name: 'Sad Pablo Escobar', boxes: 3, url: 'https://i.imgflip.com/1c1uej.jpg', desc: 'Pablo Escobar sitting alone looking sad and waiting', humor: 7, types: ['image_macro', 'memeig', 'darkhumour'] },
  { id: '309868304', name: 'Trade Offer', boxes: 3, url: 'https://i.imgflip.com/54hjww.jpg', desc: 'person offering trade: you give X, I give Y', humor: 8, types: ['image_macro', 'dank', 'uncrustamemes', 'memeig'] },
  { id: '226297822', name: 'Panik Kalm Panik', boxes: 3, url: 'https://i.imgflip.com/3qqcim.png', desc: 'three panels: panic, calm, panic again', humor: 8, types: ['image_macro', 'dank', 'memeig'] },
  { id: '135256802', name: 'Epic Handshake', boxes: 3, url: 'https://i.imgflip.com/28j0te.jpg', desc: 'two hands shaking in agreement, arm muscles flexing', humor: 6, types: ['image_macro', 'wholesome', 'memeig'] },
  { id: '180190441', name: "They're The Same Picture", boxes: 3, url: 'https://i.imgflip.com/2za3u1.jpg', desc: 'Pam from The Office comparing two identical pictures', humor: 7, types: ['image_macro', 'dank', 'memeig', 'darkhumour'] },
  { id: '100777631', name: 'Is This A Pigeon', boxes: 3, url: 'https://i.imgflip.com/1o00in.jpg', desc: 'anime character pointing at butterfly calling it a pigeon', humor: 7, types: ['image_macro', 'dank', 'memeig'] },
  { id: '148909805', name: 'Monkey Puppet', boxes: 2, url: 'https://i.imgflip.com/2gnnjh.jpg', desc: 'monkey puppet looking around nervously', humor: 7, types: ['image_macro', 'dank', 'memeig'] },
  { id: '89370399', name: 'Roll Safe Think About It', boxes: 2, url: 'https://i.imgflip.com/1h7in3.jpg', desc: 'Kayode pointing at temple, think about it expression', humor: 7, types: ['image_macro', 'uncrustamemes', 'memeig'] },
  { id: '178591752', name: 'Tuxedo Winnie The Pooh', boxes: 2, url: 'https://i.imgflip.com/2ybua0.png', desc: 'Winnie the Pooh in tuxedo vs messy Pooh comparison', humor: 8, types: ['image_macro', 'dank', 'memeig', 'nostalgia'] },
  { id: '97984', name: 'Disaster Girl', boxes: 2, url: 'https://i.imgflip.com/23ls.jpg', desc: 'girl smiling at camera while house burns behind her', humor: 7, types: ['image_macro', 'darkhumour', 'memeig'] },
  { id: '195515965', name: 'Clown Applying Makeup', boxes: 4, url: 'https://i.imgflip.com/38el31.jpg', desc: 'clown putting on makeup in four stages, becoming a clown', humor: 8, types: ['image_macro', 'dank', 'uncrustamemes', 'darkhumour'] },
  { id: '247375501', name: 'Buff Doge vs. Cheems', boxes: 4, url: 'https://i.imgflip.com/43a45p.png', desc: 'muscular doge vs sad cheems, four-panel comparison', humor: 7, types: ['image_macro', 'dank', 'uncrustamemes', 'memeig'] },
  { id: '217743513', name: 'UNO Draw 25 Cards', boxes: 2, url: 'https://i.imgflip.com/3lmzyx.jpg', desc: 'person agonizing over drawing 25 UNO cards', humor: 7, types: ['image_macro', 'memeig', 'darkhumour'] },
  { id: '61556', name: 'Grandma Finds The Internet', boxes: 2, url: 'https://i.imgflip.com/1bhw.jpg', desc: 'grandma looking shocked at computer screen', humor: 7, types: ['image_macro', 'nostalgia', 'memeig'] },
  { id: '137501417', name: 'Friendship ended', boxes: 2, url: 'https://i.imgflip.com/29v4rt.jpg', desc: 'two characters, one replaces the other in friendship', humor: 7, types: ['image_macro', 'dank', 'memeig', 'uncrustamemes'] },
]

const RECENT_KEY = 'meme_recent_templates'

function getRecent() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]') } catch { return [] }
}

function addRecent(name) {
  try {
    const recent = getRecent()
    recent.unshift(name)
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, 20)))
  } catch {}
}

export function getCoreTemplates() {
  return ALL
}

export function smartTemplateSelection(count = 30) {
  const recent = getRecent()

  const scored = ALL.map(t => {
    let score = 5
    if (recent.includes(t.name)) score -= 10
    return { ...t, score: Math.max(0.5, score) }
  })

  scored.sort((a, b) => b.score - a.score)

  const topTier = scored.filter(t => t.score > 4)
  const bottomTier = scored.filter(t => t.score <= 4)

  const selected = []
  const usedIds = new Set()

  const pickRandom = (pool, n) => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5)
    for (const t of shuffled) {
      if (selected.length >= count) break
      if (!usedIds.has(t.id)) {
        usedIds.add(t.id)
        selected.push(t)
      }
    }
  }

  pickRandom(topTier, Math.floor(count * 0.7))
  pickRandom(bottomTier, Math.floor(count * 0.3))

  return selected.slice(0, count)
}

export function formatTemplatesForPrompt(templates) {
  return templates.map(t => {
    const boxes = t.boxes || 2
    const types = t.types?.join(', ') || 'any'
    return `${t.name} [${boxes} box${boxes > 1 ? 'es' : ''}, humor:${t.humor || '?'}/10, types: ${types}] — ${t.desc || 'no description'}`
  }).join('\n')
}

export function getTemplateById(idOrName) {
  const byId = ALL.find(t => t.id === idOrName)
  if (byId) return byId
  const byName = ALL.find(t => t.name.toLowerCase() === idOrName.toLowerCase().trim())
  if (byName) return byName
  const cleaned = idOrName.replace(/\(.*?\)/g, '').replace(/—.*$/, '').trim().toLowerCase()
  return ALL.find(t => t.name.toLowerCase() === cleaned) || null
}

export function trackTemplateUsage(name) {
  addRecent(name)
}

export const CORE_TEMPLATES = ALL
