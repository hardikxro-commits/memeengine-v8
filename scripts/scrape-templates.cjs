const https = require('https');
const fs = require('fs');
const path = require('path');

const TOTAL_PAGES = 60; // 60 pages x ~36 = ~2160 + 100 API = target 2000+
const BASE = 'https://imgflip.com/memetemplates?sort=top-all-time&page=';
const API = 'https://api.imgflip.com/get_memes';

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function decodeEntities(str) {
  return str.replace(/&#039;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
}

function toId(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + c;
    hash |= 0;
  }
  return String(Math.abs(hash));
}

function parsePage(html) {
  const templates = [];
  const regex = /<img class="shadow"[^>]*alt="([^"]*)"[^>]*src="\/\/i\.imgflip\.com\/4\/([^".]+)\.jpg"/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const name = decodeEntities(match[1].replace(/ Meme Template$/, '').trim());
    const hash = match[2];
    if (name && hash) {
      templates.push({
        id: toId(hash),
        name,
        url: `https://i.imgflip.com/${hash}.jpg`,
        w: 0,
        h: 0,
        box_count: 2
      });
    }
  }
  return templates;
}

(async () => {
  console.log('Fetching imgflip API...');
  const apiRaw = await fetch(API);
  const apiData = JSON.parse(apiRaw);
  const apiMemes = (apiData.success ? apiData.data.memes : []).map(m => ({
    id: m.id, name: m.name, url: m.url, w: m.width, h: m.height, box_count: m.box_count
  }));
  console.log(`API returned ${apiMemes.length} templates`);

  const all = new Map();
  for (const m of apiMemes) {
    all.set(m.id, m);
  }

  console.log(`Scraping ${TOTAL_PAGES} pages...`);
  for (let page = 1; page <= TOTAL_PAGES; page++) {
    const url = BASE + page;
    try {
      const html = await fetch(url);
      const parsed = parsePage(html);
      let added = 0;
      for (const t of parsed) {
        if (![...all.values()].some(e => e.url === t.url)) {
          all.set(t.id, t);
          added++;
        }
      }
      console.log(`Page ${page}: +${added} new (total: ${all.size})`);
    } catch (err) {
      console.log(`Page ${page}: FAILED - ${err.message}, stopping`);
      break;
    }
    // Polite delay
    await new Promise(r => setTimeout(r, 500));
  }

  const unique = [...all.values()];
  console.log(`\nFinal total: ${unique.length} templates`);

  // Write output
  const filtered = unique.filter(m =>
    !m.name.toLowerCase().includes('blank') &&
    !m.name.toLowerCase().includes('drake')
  );
  console.log(`After filtering: ${filtered.length} templates`);

  let code = `// Auto-generated template database - ${filtered.length} templates\n`;
  code += '// Source: imgflip API + scraped memetemplates pages\n';
  code += `// Generated: ${new Date().toISOString().split('T')[0]}\n\n`;
  code += 'const ALL = [\n';

  for (const m of filtered) {
    const n = m.name.replace(/'/g, "\\'");
    code += `  { id:'${m.id}', name:'${n}', url:'${m.url}', w:${m.w}, h:${m.h}, box_count:${m.box_count} },\n`;
  }

  code += '];\n\n';
  code += 'const CACHE_KEY = "memeengine_templates_v3";\n';
  code += 'const loaded = (() => { try { const c = localStorage.getItem(CACHE_KEY); return c ? JSON.parse(c) : null; } catch { return null; } })();\n';
  code += `export const FALLBACK_TEMPLATES = loaded || ALL;\n`;
  code += `export const TEMPLATE_COUNT = ${filtered.length};\n\n`;
  code += 'export function getFallbackTemplates() { return FALLBACK_TEMPLATES; }\n';
  code += 'export function getAllTemplates() { return ALL; }\n';

  const dir = path.join(__dirname, '..', 'src', 'data');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'templates.js'), code);
  console.log('Written to src/data/templates.js');
})().catch(console.error);
