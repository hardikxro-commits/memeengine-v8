const fs = require('fs')
const path = require('path')

const TEMPLATES_PATH = path.join(__dirname, '..', 'src', 'data', 'templates.js')
const BATCH_SIZE = 30
const TIMEOUT_MS = 8000
const HEADERS = { 'User-Agent': 'Mozilla/5.0' }

const DRIVE_TEMPLATES = [
  { id:'drive_breathin_boi', name:'*breath in* boi - Spongebob Squarepants', url:'https://lh3.googleusercontent.com/d/1S_HTm9UbCu4hjaIICGSSl3h-veGme4cM', box_count:2 },
  { id:'drive_negotiator', name:'Ah, Yes. The Negotiator - Star Wars Grievous', url:'https://lh3.googleusercontent.com/d/1rT7w2y0KknDRD6gCvEIkvFSXkyfm9tjT', box_count:2 },
  { id:'drive_sleep', name:'Are You Going To Sleep? - Cerveau Brain', url:'https://lh3.googleusercontent.com/d/16fu8hIiV1ozRZegLd4zfAqX5PIqUKSvv', box_count:2 },
  { id:'drive_streetlight', name:'Bending Streetlight - Lamppost Night', url:'https://lh3.googleusercontent.com/d/1PhbtBEFm-wfLDgfIOW3EH7l8S7PqysmB', box_count:2 },
  { id:'drive_bugs_no', name:'Bugs Bunny\'s "No"', url:'https://lh3.googleusercontent.com/d/1zqUJP8xKozD2nzNzdoG06zyaAfAJgs23', box_count:2 },
  { id:'drive_peter_glasses', name:'Peter Parker\'s Glasses - Spider-Man', url:'https://lh3.googleusercontent.com/d/1bR1trP5NFX0566eBb_GalecHEvK_P71T', box_count:2 },
  { id:'drive_secrets', name:'"All Right Then, Keep Your Secrets" - Frodo', url:'https://lh3.googleusercontent.com/d/1Qsaq46bX8ylfrkCatPPHOhl8pgBsbmrF', box_count:2 },
  { id:'drive_stray_god', name:'"Every day. We stray further from god." - Perry', url:'https://lh3.googleusercontent.com/d/1FdH3GnYJ04r3w3oYeg2upyhEIJPpzTcO', box_count:2 },
  { id:'drive_stepped_shit', name:'"Ew, I Stepped In Shit" - Squash Walk', url:'https://lh3.googleusercontent.com/d/1eieflvH3do65kxW69BwRhQdlEHaKvmqX', box_count:2 },
  { id:'drive_worthy_opponent', name:'"Finally! A Worthy Opponent!" - Tai Lung', url:'https://lh3.googleusercontent.com/d/1GScvAeko5PqjP_w0jfFhRzim_d5ILDSN', box_count:2 },
  { id:'drive_good_question', name:'"Good Question" - Shrek', url:'https://lh3.googleusercontent.com/d/1_EYB24Y04TLt46SBtBKnJarJvH07yjmt', box_count:2 },
  { id:'drive_he_exists', name:'"He exists now. Only in my memory" - Titanic', url:'https://lh3.googleusercontent.com/d/1i8PJFyBe93GCYmwsPMY8N1fcOE2_8g2R', box_count:2 },
  { id:'drive_soviet_union', name:'"I Serve the Soviet Union" - Chernobyl', url:'https://lh3.googleusercontent.com/d/18hXPDYLyHZrrc0y6Vh9vOK_hCVcd04Nj', box_count:2 },
  { id:'drive_find_kill', name:'"I will find you and I will kill you" - Taken', url:'https://lh3.googleusercontent.com/d/1fD4GjXl1CAIEmg5AEEfEq7Ok95Z3E5Cv', box_count:2 },
  { id:'drive_seen_enough', name:'"I\'ve Seen Enough. I\'m Satisfied." - Dio', url:'https://lh3.googleusercontent.com/d/1OzxhaXjcwDbU11t7L5yoSUAi1E0ja_F8', box_count:2 },
  { id:'drive_learn_power', name:'"Is It Possible to Learn This Power?" - Anakin', url:'https://lh3.googleusercontent.com/d/1dqwaYTt_BzqCW6es183NZpKNExqHdb63', box_count:2 },
  { id:'drive_surprise_tool', name:'"It\'s a Surprise Tool That Will Helps Us Later" - Mickey', url:'https://lh3.googleusercontent.com/d/1Tl-t6Q6R5btNmaUTfKBBz5QeHzP4HFi-', box_count:2 },
  { id:'drive_sign_cop', name:'"Keep out or enter. I\'m a sign, not a cop" - Lisa', url:'https://lh3.googleusercontent.com/d/1hK4rfi6EZu2OOwNEuZoa6zFBVf7hjxlf', box_count:2 },
]

async function urlExists(url) {
  try {
    const controller = new AbortController()
    const t = setTimeout(() => controller.abort(), TIMEOUT_MS)
    const res = await fetch(url, { method: 'GET', signal: controller.signal, headers: HEADERS })
    clearTimeout(t)
    if (res.ok) {
      const blob = await res.blob()
      return blob.type.startsWith('image/')
    }
    return false
  } catch {
    return false
  }
}

async function main() {
  const content = fs.readFileSync(TEMPLATES_PATH, 'utf-8')
  const start = content.indexOf('const ALL = [')
  if (start === -1) throw new Error('Could not find const ALL = [')
  const end = content.indexOf('];', start)
  if (end === -1) throw new Error('Could not find end of array')

  const jsonStr = content.slice(start + 'const ALL = '.length, end + 1)
  const templates = eval(jsonStr)
  console.log(`Loaded ${templates.length} templates`)

  const already = new Set(templates.map(t => t.name.toLowerCase()))

  const driveToAdd = DRIVE_TEMPLATES.filter(d => !already.has(d.name.toLowerCase()))
  console.log(`Drive templates to add: ${driveToAdd.length} (${DRIVE_TEMPLATES.length - driveToAdd.length} already exist)`)

  const allTemplates = [...templates, ...driveToAdd]
  console.log(`Total before validation: ${allTemplates.length}`)

  const imgflipUrls = allTemplates.map(t => ({ t, url: t.url }))
  console.log(`Validating ${imgflipUrls.length} image URLs...`)

  const valid = []
  let checked = 0
  let failed = 0

  for (let i = 0; i < imgflipUrls.length; i += BATCH_SIZE) {
    const batch = imgflipUrls.slice(i, i + BATCH_SIZE)
    const results = await Promise.all(batch.map(item => urlExists(item.url)))

    for (let j = 0; j < batch.length; j++) {
      checked++
      if (results[j]) {
        valid.push(batch[j].t)
      } else {
        failed++
        console.log(`  [FAIL] ${batch[j].t.name} - ${batch[j].url}`)
      }
    }

    const pct = ((i + batch.length) / imgflipUrls.length * 100).toFixed(1)
    console.log(`  Progress: ${Math.min(i + batch.length, imgflipUrls.length)}/${imgflipUrls.length} (${pct}%) - ${failed} failed so far`)
  }

  console.log(`\nDone! ${valid.length} valid, ${failed} failed`)

  const footer = content.slice(end + 2)

  const output = `// Auto-generated template database - ${valid.length} templates
// Source: imgflip API + scraped memetemplates pages + Google Drive
// Generated: ${new Date().toISOString().slice(0, 10)}

const ALL = ${JSON.stringify(valid, null, 2)}${footer}
`

  fs.writeFileSync(TEMPLATES_PATH, output, 'utf-8')
  console.log(`Written to ${TEMPLATES_PATH}`)
}

main().catch(err => { console.error(err); process.exit(1) })
