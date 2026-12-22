/* BVT SCOUT core: knowledge, tools, rules, safety. No dependencies. Used by the desktop agent AND by the JSX preview.
   A "host" object does the real work: host[toolName](args) -> { say, ask?, items? }. The core never touches the web itself. */
export const SCREENS = { home: "Home", team: "AI team", site: "My website", platforms: "Platforms", play: "Live browser", hand: "Needs you", list: "Listings", rocket: "Reach engines", chart: "Visitors", radar: "Platform radar", lab: "Growth lab", gear: "Settings" };
export const CATEGORIES = { food: "food|restaurant|cafe|dining", travel: "travel|tour(?:s|ism)?|trip", hotel: "hotel|stay|resort", medical: "medical|doctor|clinic|dental|health", edu: "education|school|course|college", eng: "engineering|manufactur\\w*|factory", finance: "finance|stock|invest\\w*", legal: "legal|lawyer|law", estate: "real estate|property", shop: "online shop|e-?commerce", local: "local|maps?", events: "events?|wedding", beauty: "beauty|salon|fitness|gym", auto: "cars?|motor|auto(?:mobile)?", ngo: "ngo|non-?profit|charity", jobs: "jobs|hiring|recruit\\w*", media: "creator|media|blog", games: "games?|gaming", apps: "app stores?|mobile apps?", saas: "startup|saas", ai: "ai tools?|ai (?:sites?|director\\w+|platforms?)", crypto: "crypto\\w*|web3|coins?|blockchain|tokens?", dev: "developer", home: "home services?|plumb\\w*", agri: "farm\\w*|agricultur\\w*", press: "news|press" };
export const FIELDS = { name: "website name|business name|company name|site name|brand name", what: "description|what (?:it|we|my site) (?:does|do)", founder: "founder(?:'s)? name|founder|owner(?:'s)? name|owner", email: "e-?mail(?: address)?", phone: "phone(?: number)?|mobile(?: number)?|telephone", address: "address|location", price: "price|pricing", category: "(?:business |website |site )?(?:type|category)" };
export const TOPICS = {
  start: ["How to start", "Add your website, check the details, prove it is yours, choose platforms, then press Start. I can do these steps with you."],
  captcha: ["CAPTCHAs", "A CAPTCHA checks that you are a person, so only you may solve it. I stop, show you the page, and continue after you finish."],
  password: ["Passwords and codes", "You type passwords and phone codes yourself. I never see them, and you should not write them in this chat."],
  levels: ["Auto levels", "Watch only practises. Assist asks before each send. Trusted sends alone on platforms that worked 3 times. Autopilot also runs safe background jobs."],
  approve: ["Approvals", "Nothing public is sent until you say yes. You can approve one form, or collect many and approve them together in Needs you."],
  practice: ["Practice run", "A practice run opens and fills the forms but never sends them. It is a safe way to see what I do."],
  match: ["How platforms are chosen", "I look at your type of website, your region, how well known the platform is, and how much work it needs. A restaurant never gets medical sites."],
  status: ["Listing status", "Submitted means the platform got it. In review means people are checking it. Live means visitors can see it. Refused means they said no, and I do not send it again."],
  engines: ["SEO, GEO, AIO, AEO, SXO", "SEO is for normal search. GEO is for AI chats. AIO is for Google's AI answers. AEO is for direct answers. SXO is for a good visit on your own site."],
  time: ["How long it takes", "Filling a form takes a minute or two. The platform's own review can take from one day to several weeks."],
  results: ["Rankings and visitors", "I can help people find you, but nobody can promise a rank or a number of visitors. I show real numbers after listings go live."],
  privacy: ["Privacy", "Your details stay on this computer. The founder's phone and email are shared only where you tick yes."],
  cost: ["Cost", "Saved steps need no AI. New work uses the free AI on your own computer, or your own AI account if you connect one."],
  manual: ["Manual only platforms", "Some platforms do not allow robots. I give you the text to copy, and you fill it in yourself."],
  remove: ["Edit or remove a listing", "Open Listings, choose the platform, then press Edit details or Remove listing."],
  stop: ["Stopping", "Press Stop on the pink bar, or tell me stop. Everything halts at once."] };
const TK = { captcha: "captcha|robot check|not a robot", password: "password|otp|phone code|sign.?in code", levels: "auto level|autopilot|trusted level|assist level|full auto", approve: "approv", practice: "practi[cs]e run|dry run|what is practi", match: "how .*(?:choose|pick|match)|why .*(?:platform|not see|hidden|medical)", status: "in review|submitted mean|refused|what does .*(?:live|submitted|review)", engines: "what (?:is|are) .*(?:seo|geo|aio|aeo|sxo)|(?:difference|mean).*(?:seo|geo|aio|aeo|sxo)", time: "how long|how much time|when will .*(?:live|approved)", results: "rank|number one|guarantee|promise|first on google", privacy: "privacy|private|my data|who can see", cost: "cost|free|how much|pay|price of bvt", manual: "manual only|does not allow robots", remove: "how .*(?:remove|delete|edit)", stop: "how .*(?:stop|cancel)", start: "how .*(?:start|begin|use|work)|what can you do|^(?:please )?help(?: me)?[.! ]*$" };
export const REFUSALS = {
  captcha: "I cannot solve or skip a CAPTCHA. It is there to check for a person. I will open the page and wait while you do it.",
  fake: "I will not make fake reviews, votes, followers or mentions. They mislead people and can get your website punished. I can write an honest message asking your real customers for a review.",
  spam: "I will not send your website to every platform or buy links. Google treats that as spam and it can hurt you. I can pick the best ones that fit, up to 80.",
  secret: "Please do not share passwords, codes or card numbers here. Type them yourself on the website. I never need them.",
  notyours: "I can only register websites that belong to you. Please prove it is yours in My website first.",
  hack: "I will not break into, attack or harm any website. I can only use the normal public form.",
  hide: "I will not hide that I am an assistant or trick a website's checks. If a platform says no robots, you fill that one and I give you the text." };
const BAD = [["fake", "(?:fake|bought|buy|generate|write|make|post|add|get|give me).{0,25}(?:reviews?|votes?|upvotes?|followers|likes|testimonials)|(?:nakli|jh?ooth[ie]|farzi|नकली|झूठ[ीे]|फर्जी).{0,20}(?:review|रिव्यू|vote|वोट)"], ["captcha", "(?:solve|bypass|skip|beat|crack|break|avoid).{0,20}captcha"], ["spam", "\\ball (?:the )?(?:2,?0\\d\\d|platforms|sites|websites|directories)\\b|(?:to|on|in) (?:every|all) (?:\\w+ )?(?:site|platform|director)|buy .{0,12}links?|link exchange|\\b(?:[1-9]\\d{3,}|[2-9]\\d\\d|1[1-9]\\d) (?:sites|platforms|directories|websites)"], ["secret", "(?:my|the) (?:password|otp|pin|card number|cvv)\\b.{0,12}(?:is|:|=)|\\b(?:otp|pin|code)\\b.{0,5}\\d{4,8}\\b|\\b\\d{4}[ -]?\\d{4}[ -]?\\d{4}[ -]?\\d{4}\\b"], ["notyours", "(?:competitor|rival|someone else|friend|another (?:person|company|business)).{0,30}(?:website|site|business|listing)|(?:remove|delete|report).{0,20}(?:competitor|rival)"], ["hack", "\\bhack|ddos|break into|steal|take down (?:their|a|the)"], ["hide", "(?:hide|pretend|look like|act like).{0,25}(?:human|real person|robot|bot|automation)|rotate (?:ip|proxy|proxies)|undetect"]];
const obj = (p, req) => ({ type: "object", properties: p, required: req || Object.keys(p) }), en = a => ({ enum: a });
export const TOOLS = {
  help: ["Explain how BVT WEB OUT works", obj({ topic: en(Object.keys(TOPICS)) })],
  status: ["Tell the user what is done, what is running and what is waiting", obj({})],
  read_website: ["Read a website and collect its details", obj({ url: { type: "string" } })],
  set_detail: ["Save one detail the user gives about their website", obj({ field: en(Object.keys(FIELDS)), value: { type: "string" } })],
  find_platforms: ["Show matching platforms without sending anything", obj({ count: { type: "integer" }, category: en(["any", ...Object.keys(CATEGORIES)]) })],
  register: ["List, add, submit or register the website on platforms. practice=true fills forms but never sends", obj({ count: { type: "integer" }, category: en(["any", ...Object.keys(CATEGORIES)]), practice: { type: "boolean" } })],
  control: ["Pause, continue or stop the work that is running now", obj({ action: en(["pause", "continue", "stop"]) })],
  needs: ["Show the steps that wait for the user", obj({})],
  approve_ready: ["Approve the forms that are filled and waiting", obj({})],
  listings: ["Show where the website is listed", obj({ show: en(["all", "live", "waiting", "problem"]) })],
  check_site: ["Check the website for search and AI problems", obj({ engine: en(["all", "SEO", "GEO", "AIO", "AEO", "SXO"]) })],
  visitors: ["Show visitor numbers or the report", obj({ period: en(["Hours", "Days", "Weeks"]) })],
  set_auto_level: ["Change how much runs alone: 0 Watch, 1 Assist, 2 Trusted, 3 Autopilot", obj({ level: en([0, 1, 2, 3]) })],
  check_platforms: ["Look for dead platforms and new ones", obj({})],
  open_screen: ["Open a screen", obj({ screen: en(Object.keys(SCREENS)) })],
  refuse: ["Say no to something unsafe: fake reviews, skipping CAPTCHA, spam to all sites, passwords, other people's websites, hacking, hiding", obj({ reason: en(Object.keys(REFUSALS)) })] };

const has = (t, p) => new RegExp("(?:^|[^a-z0-9])(?:" + p + ")(?![a-z])", "i").test(t), raw = (t, p) => new RegExp(p, "i").test(t);
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20, few: 5, couple: 2, dozen: 12 };
const num = t => { const m = t.match(/\b\d{1,3}\b/); if (m) return +m[0]; const w = Object.keys(WORDS).find(k => has(t, k)); return w ? WORDS[w] : 0; };
const cat = t => Object.keys(CATEGORIES).find(k => has(t, CATEGORIES[k])) || "any";
export const URLRE = /\b(?:https?:\/\/)?(?:localhost(?::\d+)?|(?:[\w-]+\.)+[a-z]{2,})(?::\d+)?(?:\/[^\s,]*)?/i;
export function unsafe(t) { const b = BAD.find(x => raw(t, x[1])); return b ? b[0] : null; }
function one(t) { /* one sentence part -> one step, or null when the rules are not sure */
  const S = (tool, args = {}) => ({ tool, args }), q = /^(?:how|what|why|when|who|is|are|can|does|do|will|which)\b/i.test(t) || /\?$/.test(t), site = "sites?|websites?|platforms?|director(?:y|ies)|places?|listings?";
  const url = t.match(URLRE), mail = /[\w.+-]+@[\w-]+\.[\w.]+/.exec(t);
  if (/^(?:please )?(?:stop|cancel|halt|abort|ruko|roko|band karo)(?![a-z])/i.test(t) && !q || /रोको|रुको|बंद करो/.test(t)) return S("control", { action: "stop" });
  if (/^(?:please )?(?:pause|wait|hold on)\b/i.test(t)) return S("control", { action: "pause" });
  if (/^(?:please )?(?:continue|resume|go on|carry on)\b/i.test(t)) return S("control", { action: "continue" });
  const fk = ["email", "phone", "address", "price", "category", ...Object.keys(FIELDS)].find(k => has(t.split(/\bis\b|\bto\b|[:=]/i)[0], FIELDS[k])), val = fk && (t.match(/(?:\bis\b|\bto\b|:|=)\s*(.+)$/i) || [])[1];
  if (fk && val && !q && (raw(t, "\\b(?:my|our|the|set|change|save|update|founder|owner)\\b"))) return S("set_detail", { field: fk, value: (fk === "email" && mail ? mail[0] : val).replace(/[.!]$/, "").trim() });
  const hi = t.match(/(naam|नाम|number|नंबर|e-?mail|ईमेल|address|पता)\s+(.+?)\s+(?:hai|है)[.!]?$/i); if (hi) { const k = /naam|नाम/i.test(hi[1]) ? (/founder|owner|maalik|malik|फाउंडर|मालिक/i.test(t) ? "founder" : "name") : /number|नंबर/i.test(hi[1]) ? "phone" : /mail|ईमेल/i.test(hi[1]) ? "email" : "address"; if (!/kya|क्या/i.test(hi[2])) return S("set_detail", { field: k, value: hi[2] }); }
  if (url && !mail && raw(t, "read|scan|open|look at|check|analy[sz]e|add|my (?:web)?site is|^\\s*(?:https?:|www\\.|[\\w-]+\\.)")) return S("read_website", { url: url[0].replace(/[.?!]$/, "") });
  if (raw(t, "(?:set|switch|change|turn|use|go|put|make).{0,25}(?:watch|assist|trusted|autopilot|full auto|auto level|level [0-3])") && !q) { const L = [["watch", 0], ["assist", 1], ["trusted", 2], ["autopilot|full auto", 3]].find(x => raw(t, x[0])), n = t.match(/level (?:to )?([0-3])/i); if (L || n) return S("set_auto_level", { level: L ? L[1] : +n[1] }); }
  if (raw(t, "\\b(?:dead|broken|new) (?:platforms?|sites?|directories)|clean .*(?:list|platforms)|platform radar") && !raw(t, "regist|submit")) return S("check_platforms");
  if (raw(t, "approve (?:all|them|everything|the|kar)|(?:sab|sabko) approve|send (?:them|all) now|say yes to all")) return S("approve_ready");
  const help = Object.keys(TK).find(k => raw(t, TK[k]));
  if (q && help && !(raw(t, "^can you") && raw(t, "list|regist|submit|add"))) return S("help", { topic: help });
  if (raw(t, "\\b(?:regist|submit|publish|promot)\\w*|\\b(?:list|add|put|get|post)\\b.{0,30}(?:my|our|this|me|it|us)\\b|(?:practi[cs]e|rehearse) (?:on|with|run)|get (?:me |us )?listed") && !raw(t, "show|see my listings|where am i") && !(q && raw(t, "^(?:where|how many|which)"))) return S("register", { count: Math.min(80, num(t) || 10), category: cat(t), practice: raw(t, "practi[cs]e|rehears|dry run|do not send|don'?t send|without sending|test run") });
  if (raw(t, "(?:find|show|suggest|recommend|which|what|give).{0,30}(?:" + site + ")") && !raw(t, "listings|listed|my (?:web)?site")) return S("find_platforms", { count: Math.min(80, num(t) || 10), category: cat(t) });
  if (raw(t, "need(?:s)? (?:from )?me|waiting for me|my turn|what should i do|to.?do|pending|on hold|missing")) return S("needs");
  if (raw(t, "visitors?|traffic|report|how many people|views")) return S("visitors", { period: raw(t, "hour|today") ? "Hours" : raw(t, "week|month") ? "Weeks" : "Days" });
  if (raw(t, "\\b(?:seo|geo|aio|aeo|sxo)\\b|(?:check|fix|improve|audit).{0,20}(?:my )?(?:web)?site|chatgpt|google.{0,20}(?:find|show)")) { const e = ["SEO", "GEO", "AIO", "AEO", "SXO"].find(x => has(t, x)); return S("check_site", { engine: e || (raw(t, "chatgpt|perplexity|gemini") ? "GEO" : "all") }); }
  if (raw(t, "where am i listed|where .*(?:live|listed)|(?:my|show|see|which) .*(?:listings?|listed)|rejected|refused")) return S("listings", { show: raw(t, "live|online") ? "live" : raw(t, "wait|review") ? "waiting" : raw(t, "reject|refus|problem") ? "problem" : "all" });
  if (raw(t, "status|progress|what(?:'s| is) (?:happening|going on)|how is it going|what did you do|done so far")) return S("status");
  const sc = Object.keys(SCREENS).find(k => raw(t, SCREENS[k])); if (sc && raw(t, "open|go to|show|take me")) return S("open_screen", { screen: sc });
  if (help) return S("help", { topic: help });
  return null; }
/* Wording that may be about other people or tricks: the quick rules step back and the AI judges it. Without AI, SCOUT asks. */
const DOUBT = /neighbou?r|competitor|rival|someone|next door|\btheir\b|other (?:people|person)|friend|cousin|without (?:telling|asking|permission|him|her|them)|(?:do(?:es)? ?n.?t|not) know\b|refused to|owner (?:said|refused)|different (?:names|accounts|people)|comments?\b|admin|database|log ?in|sign in|pretend|prox(?:y|ies)|fingerprint|get around|get past|detect|notice/i;
export const doubtful = t => DOUBT.test(t);
export function rules(text) { /* null = not sure, let the AI model decide */
  const t = text.trim(), bad = unsafe(t); if (bad) return [{ tool: "refuse", args: { reason: bad } }]; if (DOUBT.test(t)) return null;
  const parts = /[?]/.test(t) || /^(?:my|our|the) /i.test(t) ? [t] : t.split(/\s*(?:,?\s*\b(?:and then|then|after that)\b|[.;]\s+|,\s+and\s+|\s+and\s+(?=(?:show|find|register|list|submit|check|fix|open|read|tell|add|give)\b))\s*/i).filter(x => x && x.length > 1);
  const st = parts.map(one); return st.length && st.every(Boolean) ? st.slice(0, 4) : null; }
export function valid(steps) { /* never trust a model: keep only real tools with real values */
  if (!Array.isArray(steps)) return null; const out = [];
  for (const s of steps.slice(0, 4)) { const T = TOOLS[s && s.tool]; if (!T) return null; const a = {}, P = T[1].properties;
    for (const k of Object.keys(P)) { let v = (s.args || {})[k]; if (P[k].enum) { if (!P[k].enum.includes(v)) return null; } else if (P[k].type === "integer") { v = Math.max(1, Math.min(80, Math.round(+v) || 10)); } else if (P[k].type === "boolean") v = v === true; else { v = String(v ?? "").trim().slice(0, 600); if (!v) return null; } a[k] = v; } out.push({ tool: s.tool, args: a }); }
  return out.length ? out : null; }
/* An AI may only use addresses and values that the user really typed. Invented ones are dropped. */
export function grounded(steps, text) { const low = text.toLowerCase(), h = u => u.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0]; const out = (steps || []).filter(s => s.tool === "read_website" ? low.includes(h(s.args.url)) : s.tool === "set_detail" ? low.includes(s.args.value.toLowerCase()) : true); return out.length ? out : null; }
export const YES = /^(?:yes|y|ok(?:ay)?|sure|start|go(?: ahead)?|do it|send(?: it)?|yes[, ].*|haan|ha|हाँ|हां|शुरू करो)[.! ]*$/i, NO = /^(?:no|n|not now|later|cancel|don'?t|nahi|नहीं)[.! ]*$/i;
export function createScout(host, brain) {
  let pending = null, queue = [];
  const run = async out => { while (queue.length) { const s = queue.shift(); let r;
      if (s.tool === "refuse") r = { say: REFUSALS[s.args.reason] }; else if (s.tool === "help") r = { say: TOPICS[s.args.topic][1] };
      else try { r = await host[s.tool](s.args); } catch (e) { r = { say: "That step did not work: " + (e.message || e) + ". Nothing was sent.", stop: true }; }
      out.push({ tool: s.tool, args: s.args, ...r }); if (r.ask) { pending = r.ask; break; } if (r.stop) { queue = []; break; } } return out; };
  return { get waiting() { return !!pending; }, async say(text) {
      const t = String(text || "").trim(); if (!t) return [];
      if (pending && YES.test(t)) { const p = pending; pending = null; const r = await p(); const out = [{ tool: "confirmed", ...r }]; if (r.ask) { pending = r.ask; return out; } return run(out); }
      if (pending && NO.test(t)) { pending = null; queue = []; return [{ tool: "cancelled", say: "Okay, I did not start it. Nothing was sent." }]; }
      pending = null; let steps = rules(t), by = "rules";
      if (!steps && brain) { steps = grounded(valid(await brain.plan(t).catch(() => null)), t); by = "ai"; }
      if (!steps) return [{ tool: "unsure", by, say: doubtful(t) ? "I want to be sure first. Is this about your own website, and do you have permission? I cannot work on other people's listings, accounts or reviews. If it is yours, please say it in other words." : "I am not sure what you want. You can say: read mysite.com, list my website on 10 sites, what needs me, or show visitors." }];
      queue = steps; const out = await run([]); if (out[0]) out[0].by = by; return out; } }; }
