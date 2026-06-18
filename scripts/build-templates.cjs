const https = require('https');
const fs = require('fs');
const path = require('path');

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

(async () => {
  const api = await fetch('https://api.imgflip.com/get_memes');
  if (!api.success) { console.log('API failed'); return; }

  const memes = api.data.memes.filter(m =>
    !m.name.toLowerCase().includes('drake') &&
    !m.name.toLowerCase().includes('blank')
  );

  const extras = [
    { id:'93895088', name:'Expanding Brain', url:'https://i.imgflip.com/1jwhww.jpg', width:857, height:1202, box_count:4 },
    { id:'101470', name:'Ancient Aliens', url:'https://i.imgflip.com/26am.jpg', width:500, height:437, box_count:2 },
    { id:'55311130', name:'This Is Fine', url:'https://i.imgflip.com/wxica.jpg', width:580, height:282, box_count:2 },
    { id:'61579', name:'One Does Not Simply', url:'https://i.imgflip.com/1bij.jpg', width:568, height:335, box_count:2 },
    { id:'61520', name:'Futurama Fry', url:'https://i.imgflip.com/1bgw.jpg', width:552, height:414, box_count:2 },
    { id:'61544', name:'Success Kid', url:'https://i.imgflip.com/1bhk.jpg', width:500, height:500, box_count:2 },
    { id:'61556', name:'Grandma Finds Internet', url:'https://i.imgflip.com/1bhw.jpg', width:640, height:480, box_count:2 },
    { id:'438680', name:'Batman Slapping Robin', url:'https://i.imgflip.com/9ehk.jpg', width:400, height:387, box_count:2 },
    { id:'1035805', name:'Boardroom Meeting Suggestion', url:'https://i.imgflip.com/m78d.jpg', width:500, height:649, box_count:4 },
    { id:'3218037', name:'This Is Where I Put My Trophy', url:'https://i.imgflip.com/1wz1x.jpg', width:300, height:418, box_count:2 },
    { id:'4087833', name:'Waiting Skeleton', url:'https://i.imgflip.com/2fm6x.jpg', width:298, height:403, box_count:2 },
    { id:'5496396', name:'Leonardo Dicaprio Cheers', url:'https://i.imgflip.com/39t1o.jpg', width:600, height:400, box_count:2 },
    { id:'6235864', name:'Finding Neverland', url:'https://i.imgflip.com/3pnmg.jpg', width:423, height:600, box_count:3 },
    { id:'14371066', name:'Star Wars Yoda', url:'https://i.imgflip.com/8k0sa.jpg', width:620, height:714, box_count:2 },
    { id:'16464531', name:'But Thats None Of My Business', url:'https://i.imgflip.com/9sw43.jpg', width:600, height:600, box_count:2 },
    { id:'27813981', name:'Hide the Pain Harold', url:'https://i.imgflip.com/gk5el.jpg', width:480, height:601, box_count:2 },
    { id:'28251713', name:'Oprah You Get A', url:'https://i.imgflip.com/gtj5t.jpg', width:620, height:465, box_count:2 },
    { id:'29562797', name:'Im The Captain Now', url:'https://i.imgflip.com/hlmst.jpg', width:478, height:350, box_count:2 },
    { id:'29617627', name:'Look At Me', url:'https://i.imgflip.com/hmt3v.jpg', width:300, height:300, box_count:2 },
    { id:'50421420', name:'Disappointed Black Guy', url:'https://i.imgflip.com/u0pf0.jpg', width:1172, height:756, box_count:2 },
    { id:'67452763', name:'Squidward Window', url:'https://i.imgflip.com/145qvv.jpg', width:598, height:420, box_count:2 },
    { id:'77045868', name:'Pawn Stars Best I Can Do', url:'https://i.imgflip.com/19vcz0.jpg', width:624, height:352, box_count:2 },
    { id:'79132341', name:'Bike Fall', url:'https://i.imgflip.com/1b42wl.jpg', width:500, height:680, box_count:3 },
    { id:'84341851', name:'Evil Kermit', url:'https://i.imgflip.com/1e7ql7.jpg', width:700, height:325, box_count:2 },
    { id:'89370399', name:'Roll Safe Think About It', url:'https://i.imgflip.com/1h7in3.jpg', width:702, height:395, box_count:2 },
    { id:'91538330', name:'X Everywhere', url:'https://i.imgflip.com/1ihzfe.jpg', width:2118, height:1440, box_count:2 },
    { id:'91545132', name:'Trump Bill Signing', url:'https://i.imgflip.com/1ii4oc.jpg', width:1866, height:1529, box_count:2 },
    { id:'101288', name:'Third World Skeptical Kid', url:'https://i.imgflip.com/265k.jpg', width:426, height:426, box_count:2 },
    { id:'101716', name:'Yo Dawg Heard You', url:'https://i.imgflip.com/26hg.jpg', width:500, height:323, box_count:2 },
    { id:'102156234', name:'Mocking Spongebob', url:'https://i.imgflip.com/1otk96.jpg', width:502, height:353, box_count:2 },
    { id:'110133729', name:'Spiderman Pointing', url:'https://i.imgflip.com/1tkjq9.jpg', width:800, height:450, box_count:2 },
    { id:'114585149', name:'Inhaling Seagull', url:'https://i.imgflip.com/1w7ygt.jpg', width:1269, height:2825, box_count:4 },
    { id:'119139145', name:'Blank Nut Button', url:'https://i.imgflip.com/1yxkcp.jpg', width:600, height:446, box_count:2 },
    { id:'119215120', name:'Types of Headaches', url:'https://i.imgflip.com/1yz6z4.jpg', width:483, height:497, box_count:2 },
    { id:'123999232', name:'The Scroll Of Truth', url:'https://i.imgflip.com/21tqf4.jpg', width:1280, height:1236, box_count:2 },
    { id:'124055727', name:'Yall Got Any More Of That', url:'https://i.imgflip.com/21uy0f.jpg', width:600, height:471, box_count:2 },
    { id:'124822590', name:'Left Exit 12 Off Ramp', url:'https://i.imgflip.com/22bdq6.jpg', width:804, height:767, box_count:3 },
    { id:'129242436', name:'Change My Mind', url:'https://i.imgflip.com/24y43o.jpg', width:482, height:361, box_count:2 },
    { id:'129315248', name:'No - Yes', url:'https://i.imgflip.com/24zoa8.jpg', width:429, height:343, box_count:2 },
    { id:'131087935', name:'Running Away Balloon', url:'https://i.imgflip.com/261o3j.jpg', width:761, height:1024, box_count:5 },
    { id:'131940431', name:'Grus Plan', url:'https://i.imgflip.com/26jxvz.jpg', width:700, height:449, box_count:4 },
    { id:'134797956', name:'American Chopper Argument', url:'https://i.imgflip.com/2896ro.jpg', width:640, height:1800, box_count:5 },
    { id:'135256802', name:'Epic Handshake', url:'https://i.imgflip.com/28j0te.jpg', width:900, height:645, box_count:3 },
    { id:'135678846', name:'Who Killed Hannibal', url:'https://i.imgflip.com/28s2gu.jpg', width:1280, height:1440, box_count:3 },
    { id:'137501417', name:'Friendship Ended', url:'https://i.imgflip.com/29v4rt.jpg', width:800, height:600, box_count:2 },
    { id:'142009471', name:'Is This Butterfly', url:'https://i.imgflip.com/2cjr7j.jpg', width:1587, height:1425, box_count:3 },
    { id:'145139900', name:'Scooby Doo Mask Reveal', url:'https://i.imgflip.com/2eeunw.jpg', width:720, height:960, box_count:4 },
    { id:'148909805', name:'Monkey Puppet', url:'https://i.imgflip.com/2gnnjh.jpg', width:923, height:768, box_count:2 },
    { id:'155067746', name:'Surprised Pikachu', url:'https://i.imgflip.com/2kbn1e.jpg', width:1893, height:1893, box_count:3 },
    { id:'161865971', name:'Marked Safe From', url:'https://i.imgflip.com/2odckz.jpg', width:618, height:499, box_count:2 },
    { id:'162372564', name:'Domino Effect', url:'https://i.imgflip.com/2oo7h0.jpg', width:820, height:565, box_count:2 },
    { id:'166969924', name:'Flex Tape', url:'https://i.imgflip.com/2reqtg.png', width:510, height:572, box_count:3 },
    { id:'171305372', name:'Soldier Protecting Child', url:'https://i.imgflip.com/2tzo2k.jpg', width:540, height:440, box_count:3 },
    { id:'177682295', name:'You Guys Are Getting Paid', url:'https://i.imgflip.com/2xscjb.png', width:520, height:358, box_count:2 },
    { id:'178591752', name:'Tuxedo Winnie Pooh', url:'https://i.imgflip.com/2ybua0.png', width:800, height:582, box_count:2 },
    { id:'180190441', name:'Theyre The Same Picture', url:'https://i.imgflip.com/2za3u1.jpg', width:1363, height:1524, box_count:3 },
    { id:'187102311', name:'Three Headed Dragon', url:'https://i.imgflip.com/33e92f.jpg', width:680, height:544, box_count:4 },
    { id:'188390779', name:'Woman Yelling At Cat', url:'https://i.imgflip.com/345v97.jpg', width:680, height:438, box_count:2 },
    { id:'195515965', name:'Clown Applying Makeup', url:'https://i.imgflip.com/38el31.jpg', width:750, height:798, box_count:4 },
    { id:'206151308', name:'Spider Man Triple', url:'https://i.imgflip.com/3eqjd8.jpg', width:600, height:551, box_count:3 },
    { id:'208915813', name:'George Bush 911', url:'https://i.imgflip.com/3gdsh1.jpg', width:300, height:180, box_count:2 },
    { id:'216523697', name:'All My Homies Hate', url:'https://i.imgflip.com/3kwur5.jpg', width:680, height:615, box_count:2 },
    { id:'217743513', name:'UNO Draw 25', url:'https://i.imgflip.com/3lmzyx.jpg', width:500, height:494, box_count:2 },
    { id:'221578498', name:'Grant Gustin Over Grave', url:'https://i.imgflip.com/3nx72a.png', width:500, height:475, box_count:2 },
    { id:'222403160', name:'Bernie Once Again Asking', url:'https://i.imgflip.com/3oevdk.jpg', width:750, height:750, box_count:2 },
    { id:'224014000', name:'Bernie Again', url:'https://i.imgflip.com/3pdf2w.png', width:926, height:688, box_count:2 },
    { id:'224514655', name:'Anime Girl Hiding Terminator', url:'https://i.imgflip.com/3po4m7.jpg', width:581, height:633, box_count:2 },
    { id:'226297822', name:'Panik Kalm Panik', url:'https://i.imgflip.com/3qqcim.png', width:640, height:881, box_count:3 },
    { id:'234202281', name:'AJ Styles Undertaker', url:'https://i.imgflip.com/3vfrmx.jpg', width:933, height:525, box_count:2 },
    { id:'247113703', name:'Train Hitting School Bus', url:'https://i.imgflip.com/434i5j.png', width:920, height:1086, box_count:2 },
    { id:'247375501', name:'Buff Doge vs Cheems', url:'https://i.imgflip.com/43a45p.png', width:937, height:720, box_count:4 },
    { id:'252600902', name:'Always Has Been', url:'https://i.imgflip.com/46e43q.png', width:960, height:540, box_count:2 },
    { id:'252758727', name:'Mother Ignoring Drowning Kid', url:'https://i.imgflip.com/46hhvr.jpg', width:782, height:1032, box_count:4 },
    { id:'259237855', name:'Laughing Leo', url:'https://i.imgflip.com/4acd7j.png', width:470, height:470, box_count:2 },
    { id:'284929871', name:'They Dont Know', url:'https://i.imgflip.com/4pn1an.png', width:671, height:673, box_count:2 },
    { id:'309668311', name:'Two Paths', url:'https://i.imgflip.com/54d9lj.png', width:416, height:416, box_count:3 },
    { id:'309868304', name:'Trade Offer', url:'https://i.imgflip.com/54hjww.jpg', width:607, height:794, box_count:3 },
    { id:'316466202', name:'Where Monkey', url:'https://i.imgflip.com/58eyvu.png', width:1113, height:629, box_count:2 },
    { id:'322841258', name:'Anakin Padme 4 Panel', url:'https://i.imgflip.com/5c7lwq.png', width:768, height:768, box_count:3 },
    { id:'354700819', name:'Two Guys On A Bus', url:'https://i.imgflip.com/5v6gwj.jpg', width:762, height:675, box_count:2 },
    { id:'360597639', name:'Competition Opponent', url:'https://i.imgflip.com/5youx3.jpg', width:916, height:900, box_count:2 },
    { id:'370867422', name:'Megamind Peeking', url:'https://i.imgflip.com/64sz4u.png', width:540, height:540, box_count:2 },
    { id:'371619279', name:'Megamind No Bitches', url:'https://i.imgflip.com/65939r.jpg', width:674, height:734, box_count:2 },
    { id:'427308417', name:'0 Days Without Lenny', url:'https://i.imgflip.com/72epa9.png', width:619, height:403, box_count:2 },
    { id:'505705955', name:'Absolute Cinema', url:'https://i.imgflip.com/8d317n.png', width:936, height:725, box_count:2 },
    { id:'533936279', name:'Bell Curve', url:'https://i.imgflip.com/8tw3vb.png', width:675, height:499, box_count:3 },
    { id:'87743020', name:'Two Buttons', url:'https://i.imgflip.com/1g8my4.jpg', width:600, height:908, box_count:3 },
    { id:'112126428', name:'Distracted Boyfriend', url:'https://i.imgflip.com/1ur9b0.jpg', width:1200, height:800, box_count:3 },
    { id:'21735', name:'The Rock Driving', url:'https://i.imgflip.com/grr.jpg', width:568, height:700, box_count:2 },
    { id:'80707627', name:'Sad Pablo Escobar', url:'https://i.imgflip.com/1c1uej.jpg', width:720, height:709, box_count:3 },
    { id:'97984', name:'Disaster Girl', url:'https://i.imgflip.com/23ls.jpg', width:500, height:375, box_count:2 },
    { id:'163573', name:'Imagination Spongebob', url:'https://i.imgflip.com/3i7p.jpg', width:500, height:366, box_count:2 },
    { id:'100777631', name:'Is This A Pigeon', url:'https://i.imgflip.com/1o00in.jpg', width:1587, height:1425, box_count:3 },
    { id:'99683372', name:'Sleeping Shaq', url:'https://i.imgflip.com/1nck6k.jpg', width:640, height:631, box_count:2 },
    { id:'101956210', name:'Whisper and Goosebumps', url:'https://i.imgflip.com/1op9wy.jpg', width:600, height:600, box_count:2 },
    { id:'92084495', name:'Charlie Conspiracy', url:'https://i.imgflip.com/1itoun.jpg', width:1024, height:768, box_count:2 },
    { id:'72525473', name:'Say The Line Bart', url:'https://i.imgflip.com/176h0h.jpg', width:395, height:650, box_count:3 },
  ].filter(e => !memes.find(m => m.id === e.id));

  const all = [...memes, ...extras].filter(m =>
    !m.name.toLowerCase().includes('drake') &&
    !m.name.toLowerCase().includes('blank')
  );

  const seen = new Set();
  const unique = all.filter(m => { if (seen.has(m.id)) return false; seen.add(m.id); return true; });

  console.log(`Total unique templates: ${unique.length}`);

  let code = `// Auto-generated template database - ${unique.length} templates\n`;
  code += '// Source: imgflip API + curated additions\n';
  code += `// Generated: ${new Date().toISOString().split('T')[0]}\n\n`;
  code += 'const ALL = [\n';

  for (const m of unique) {
    const n = m.name.replace(/'/g, "\\'");
    code += `  { id:'${m.id}', name:'${n}', url:'${m.url}', w:${m.width}, h:${m.height}, boxes:${m.box_count} },\n`;
  }

  code += '];\n\n';
  code += 'const CACHE_KEY = "memeengine_templates_v3";\n';
  code += 'const loaded = (() => { try { const c = localStorage.getItem(CACHE_KEY); return c ? JSON.parse(c) : null; } catch { return null; } })();\n';
  code += `export const FALLBACK_TEMPLATES = loaded || ALL;\n`;
  code += `export const TEMPLATE_COUNT = ${unique.length};\n\n`;
  code += 'export function getFallbackTemplates() { return FALLBACK_TEMPLATES; }\n';
  code += 'export function getAllTemplates() { return ALL; }\n';

  const dir = path.join(__dirname, '..', 'src', 'data');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'templates.js'), code);
  console.log('Written to src/data/templates.js');
})().catch(console.error);
