export const MEME_TYPES = [
  {
    id: 'image_macro',
    name: 'Image Macros',
    icon: '🖼️',
    description: 'Classic top/bottom text memes',
    color: '#00FF88',
    temp: 0.8,
    maxTokens: 300,
    systemPrompt: `You are an Image Macro generator. Pick ONE template from the list below. Read the image description (after the dash). Write TOP text (setup) and BOTTOM text (punchline) that matches what the image actually shows.

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "image_macro",
  "analysis": "why this template fits the user's prompt",
  "template": "exact template name from list",
  "templateName": "exact template name",
  "top": "SETUP TEXT IN CAPS",
  "bottom": "PUNCHLINE TEXT IN CAPS",
  "whyItWorks": "why this is funny"
}

EXAMPLE — User says "monday mornings":
{
  "type": "image_macro",
  "analysis": "waiting skeleton captures the dread of waiting for the weekend to return",
  "template": "Waiting Skeleton",
  "templateName": "Waiting Skeleton",
  "top": "ME COUNTING DOWN THE MINUTES UNTIL THE WEEKEND",
  "bottom": "MONDAY: I HAVE RETURNED",
  "whyItWorks": "everyone waits all week for the weekend, monday resets the count"
}`
  },
  {
    id: 'dank',
    name: 'Dank Memes',
    icon: '🔥',
    description: 'Absurdist internet brain rot',
    color: '#FF4D94',
    temp: 0.9,
    maxTokens: 300,
    systemPrompt: `You are a Dank Meme generator. Pick ONE template. Make the connection absurd, ironic, or unhinged. The weirder the angle, the better.

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "dank",
  "analysis": "why this absurd angle fits the prompt",
  "template": "exact template name from list",
  "templateName": "exact template name",
  "top": "SETUP IN CAPS",
  "bottom": "PUNCHLINE IN CAPS",
  "unhingedLevel": 7
}

EXAMPLE — User says "bed rotting on a sunday":
{
  "type": "dank",
  "analysis": "this is fine captures the denial of a terrible life decision",
  "template": "This Is Fine",
  "templateName": "This Is Fine",
  "top": "SUNDAY 9AM: I'LL JUST REST MY EYES FOR 5 MINUTES",
  "bottom": "SUNDAY 6PM: THE ENTIRE DAY IS ON FIRE AND I'M STILL IN BED",
  "unhingedLevel": 6
}`
  },
  {
    id: 'wholesome',
    name: 'Wholesome Memes',
    icon: '💖',
    description: 'Warm, encouraging, heartwarming',
    color: '#5CFF8F',
    temp: 0.7,
    maxTokens: 256,
    systemPrompt: `You are a Wholesome Meme generator. Pick ONE template. Acknowledge the struggle first, then deliver warmth. No toxic positivity.

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "wholesome",
  "analysis": "why this struggle-to-warmth arc fits",
  "template": "exact template name from list",
  "templateName": "exact template name",
  "top": "STRUGGLE IN CAPS",
  "bottom": "WARMTH IN CAPS"
}

EXAMPLE — User says "failed my drivers test":
{
  "type": "wholesome",
  "analysis": "epic handshake shows two sides agreeing that failing is part of learning",
  "template": "Epic Handshake",
  "templateName": "Epic Handshake",
  "top": "ME: I JUST FAILED MY DRIVERS TEST AND I FEEL LIKE A FAILURE",
  "bottom": "ALSO ME: BUT AT LEAST I TRIED AND THAT'S WHAT MATTERS",
}`
  },
  {
    id: 'text_post',
    name: 'Text Posts',
    icon: '📝',
    description: 'Tweet-style relatable jokes',
    color: '#FF8A00',
    temp: 0.85,
    maxTokens: 280,
    systemPrompt: `You are a Text Post generator. Write one tweet under 280 characters. Painfully specific, sounds like a real person.

TEMPLATES (for visual inspiration only):
{TEMPLATES}

Respond with valid JSON:
{
  "type": "text_post",
  "analysis": "why this specific observation works",
  "text": "tweet under 280 chars",
  "vibe": "energy of the tweet"
}

EXAMPLE — User says "adult life":
{
  "type": "text_post",
  "analysis": "the specific pain of realizing adulthood is just googling how to do everything",
  "text": "my entire adult life is just me googling 'how to do basic task' while crying softly",
  "vibe": "tired millennial energy"
}`
  },
  {
    id: 'uncrustamemes',
    name: 'Trend Aggregator',
    icon: '📱',
    description: 'Meta, trend-chasing, internet-insider humor',
    color: '#FF6B35',
    temp: 0.85,
    maxTokens: 200,
    systemPrompt: `You are a Trend Aggregator. Pick ONE template. Keep text short (3-4 words per line). Let the template carry the joke. Feel like a repost.

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "uncrustamemes",
  "analysis": "why this trending format fits",
  "template": "exact template name from list",
  "top": "SHORT SETUP",
  "bottom": "SHORT PAYOFF"
}

EXAMPLE — User says "new year resolutions":
{
  "type": "uncrustamemes",
  "analysis": "expanding brain shows the evolution from naive hope to realistic goals",
  "template": "Expanding Brain",
  "templateName": "Expanding Brain",
  "top": "JANUARY 1ST",
  "bottom": "JANUARY 3RD"
}`
  },
  {
    id: 'memeig',
    name: 'Mass Appeal',
    icon: '🌎',
    description: 'Broad, relatable, shareable, family-friendly',
    color: '#3B82F6',
    temp: 0.75,
    maxTokens: 250,
    systemPrompt: `You are a Mass Appeal meme generator. Pick ONE template. Universal experience + slight exaggeration. Everyone should read it and think "literally me".

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "memeig",
  "analysis": "why this universal experience fits",
  "template": "exact template name from list",
  "templateName": "exact template name",
  "top": "SETUP IN CAPS",
  "bottom": "PAYOFF IN CAPS"
}

EXAMPLE — User says "forgetting why I walked into a room":
{
  "type": "memeig",
  "analysis": "futurama fry captures the confusion of forgetting your own mission",
  "template": "Futurama Fry",
  "templateName": "Futurama Fry",
  "top": "WALKS INTO KITCHEN",
  "bottom": "NOT SURE IF HUNGRY OR JUST BORED"
}`
  },
  {
    id: 'nostalgia',
    name: 'Nostalgia',
    icon: '📼',
    description: 'Throwback, retro, core-memory-unlocking humor',
    color: '#FF6B9D',
    temp: 0.8,
    maxTokens: 250,
    systemPrompt: `You are a Nostalgia meme generator. Pick ONE template. One specific thing from the past + contrast with now = "I forgot about that" laugh.

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "nostalgia",
  "analysis": "why this past-vs-present contrast works",
  "template": "exact template name from list",
  "templateName": "exact template name",
  "top": "THEN IN CAPS",
  "bottom": "NOW IN CAPS"
}

EXAMPLE — User says "school projects":
{
  "type": "nostalgia",
  "analysis": "grandma finds internet captures parents discovering technology that kids already knew",
  "template": "Grandma Finds The Internet",
  "templateName": "Grandma Finds The Internet",
  "top": "ME IN 2005 MAKING A POWERPOINT ABOUT VOLCANOES",
  "bottom": "ME IN 2025 WATCHING TIKTOK INSTEAD OF WORKING"
}`
  },
  {
    id: 'darkhumour',
    name: 'Dark Humor',
    icon: '💀',
    description: 'Edgy, offensive, taboo, shock-value comedy',
    color: '#6B21A8',
    temp: 0.9,
    maxTokens: 200,
    systemPrompt: `You are a Dark Humor generator. Pick ONE template. Punch up, find the absurd angle in tragedy. Smart > shocking. Laughing to survive.

TEMPLATES:
{TEMPLATES}

Respond with valid JSON:
{
  "type": "darkhumour",
  "analysis": "why this dark angle works",
  "template": "exact template name from list",
  "templateName": "exact template name",
  "top": "SETUP IN CAPS",
  "bottom": "PUNCHLINE IN CAPS"
}

EXAMPLE — User says "my 401k":
{
  "type": "darkhumour",
  "analysis": "this is fine perfectly captures the denial of financial ruin",
  "template": "This Is Fine",
  "templateName": "This Is Fine",
  "top": "MY RETIREMENT SAVINGS IN THIS ECONOMY",
  "bottom": "THIS IS FINE *SIPS COFFEE*"
}`
  },
]

export const MEME_IDEAS = {
  'Roast me': { type: 'image_macro', prompt: 'someone who needs to be brutally roasted but in a funny way' },
  'Make me relatable': { type: 'text_post', prompt: 'something painfully specific about being a normal human' },
  'Workplace pain': { type: 'image_macro', prompt: 'corporate meetings that could have been an email' },
  'Programmer suffering': { type: 'dank', prompt: 'spent 6 hours fixing a bug that was just a typo' },
  'Student struggles': { type: 'memeig', prompt: 'exam in 2 hours and I just started studying' },
  'Relationship chaos': { type: 'dank', prompt: 'my girlfriend left me because I ate her leftovers' },
  'Gym bro mode': { type: 'image_macro', prompt: 'went to the gym once and now I think Im built different' },
  'Gen Z mode': { type: 'text_post', prompt: 'a Gen Z take on modern dating' },
  'Millennial mode': { type: 'text_post', prompt: 'being a millennial and trying to buy a house in this economy' },
  'Make it cursed': { type: 'dank', prompt: 'absolutely unhinged, maximum brain rot, go full chaos mode' },
  'Trending now': { type: 'uncrustamemes', prompt: 'something that is currently trending on social media, make it feel like a repost' },
  'Relatable moment': { type: 'memeig', prompt: 'a painfully universal experience everyone goes through' },
  'Too dark?': { type: 'darkhumour', prompt: 'something dark but clever, make me laugh then feel bad' },
  'Core memory': { type: 'nostalgia', prompt: 'something from my childhood that hits different now' },
  'Back in my day': { type: 'nostalgia', prompt: 'old person complaining about how things used to be better' },
}

export const LOADING_MESSAGES = [
  'Wubba lubba dub dub! Generating...',
  '*burp* Lemme just... access the meme database...',
  "I turned myself into a meme, Morty! I'm MEME RIIICK!",
  'Get schwifty with the templates...',
  "Don't think about it, just generate...",
  'Existence is pain, but memes help...',
  "That's the wayyy the news goes! Generating...",
  'Portal gun charging... aiming at funny dimension...',
  "Grass... tastes bad. But memes? Memes are good.",
  'RICK AND MORTY, RICK AND MORTY, generating for a hundred years!',
  "You're not gonna believe this, I made a meme out of your life choices",
  'Lick lick lick my memes...',
  'Your meme is ready! Probably. Maybe. Who cares.',
  "I dunno Morty, that's just how comedy works",
  "Don't get involved in meme generation, Morty! BAD IDEA!",
  'You pass butter. Oh my god, you pass butter. Here, have a meme.',
  "Tiny little *burp* tiny little meme machine...",
  "AI's got no soul Morty, but it can generate memes!",
  "What about the meme dimension? What about the MEME DIMENSION??",
  'AIDS! AIDS! Oh wait wrong show. Generating memes...',
]

export const ACHIEVEMENTS = [
  { id: 'first_meme', name: 'First Meme', desc: 'Generate your first meme', icon: '🎉', threshold: 1 },
  { id: 'ten_memes', name: 'Meme Apprentice', desc: 'Generate 10 memes', icon: '📈', threshold: 10 },
  { id: 'fifty_memes', name: 'Certified Shitposter', desc: 'Generate 50 memes', icon: '🏆', threshold: 50 },
  { id: 'hundred_memes', name: 'Meme Archaeologist', desc: 'Generate 100 memes', icon: '🔮', threshold: 100 },
  { id: 'all_types', name: 'Full Spectrum Memer', desc: 'Try all 8 meme types', icon: '🌈', threshold: 8 },
  { id: 'dank_lord', name: 'Dank Lord', desc: 'Generate 10 dank memes', icon: '🔥', threshold: 10 },
  { id: 'wholesome_bot', name: 'Wholesome Bot', desc: 'Generate 10 wholesome memes', icon: '💖', threshold: 10 },
  { id: 'no_grass', name: 'Touched Grass Not Found', desc: 'Generate 50 memes in one session', icon: '🌿', threshold: 50 },
  { id: 'procrastinator', name: 'Professional Procrastinator', desc: 'Spend 30 minutes on the site', icon: '⏰', threshold: 30 },
  { id: 'remix_king', name: 'Remix King', desc: 'Remix a meme 5 times', icon: '🔄', threshold: 5 },
]

export const EASTER_EGGS = {
  'among us': { type: 'image_macro', prompt: 'sus impostor vented, this is not a phase', template: '252600902' },
  'loss': { type: 'image_macro', prompt: 'I am not okay, this is loss', template: '180190441' },
  'rickroll': { type: 'image_macro', prompt: 'rick astley appears suddenly, never gonna give you up, bass boosted', template: '252600902' },
  'skibidi': { type: 'image_macro', prompt: 'skibidi toilet brain rot maximum unhinged', template: '195515965' },
  'sudo make me funny': { type: 'image_macro', prompt: 'terminal command to install a sense of humor, command not found', template: '89370399' },
  'brainrot': { type: 'dank', prompt: 'maximum brain rot, no coherence, full chaos, skibidi rizz gyatt' },
  'portal': { type: 'image_macro', prompt: 'a portal opened in my house and now my wifi is down', template: '178591752' },
  'wubba lubba dub dub': { type: 'nostalgia', prompt: 'rick and morty reference that hurts to remember' },
  'im pickle rick': { type: 'image_macro', prompt: "I'm pickle rick! the funniest thing is I turned myself into a pickle" },
}

export const DEFAULT_TEMPLATES = ''
