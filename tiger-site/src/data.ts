export const MAIL = 'thewhitetigerdotin@gmail.com';
export const mailto = (subject: string, body = '') =>
  `mailto:${MAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const ENGINES = ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'Copilot', 'AI Overviews', 'Meta AI'];

/** ₹ formatting in Indian digit grouping. */
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

/* ─────────────────────────────────────────────────────────────
   PRICING — benchmarked against the Dec-2026 market:
   · Global AI-visibility tools: ~$29–$495/mo (Otterly, Peec AI)
   · Indian GEO agency retainers: ~₹35k (entry) → ₹75k–₹3.5L/mo
   Our tiers sit at / just below the market average and keep a
   ~60–70% gross margin after LLM query + infra cost.
   All prices exclude 18% GST.
   ───────────────────────────────────────────────────────────── */

export type Plan = {
  id: string;
  name: string;
  monthly: number | null;      // null = custom
  tagline: string;
  limits: { brands: number; prompts: number; engines: number; daily: boolean };
  feats: string[];
  cta: string;
  badge?: string;
};

export const PLANS: Plan[] = [
  {
    id: 'audit', name: 'Free Audit', monthly: 0,
    tagline: 'A one-time snapshot of how AI talks about you.',
    limits: { brands: 1, prompts: 10, engines: 3, daily: false },
    feats: ['1 brand · 10 buyer prompts', 'ChatGPT, Gemini & Perplexity', 'Visibility score + top 3 fixes', 'PDF report in 48 hours'],
    cta: 'Get my free audit',
  },
  {
    id: 'starter', name: 'Starter', monthly: 2999,
    tagline: 'For founders & local brands getting started.',
    limits: { brands: 1, prompts: 30, engines: 3, daily: false },
    feats: ['1 brand + 2 competitors', '30 tracked prompts', '3 AI engines · weekly runs', 'Citation & sentiment tracking', '2 team seats'],
    cta: 'Start Starter',
  },
  {
    id: 'growth', name: 'Growth', monthly: 9999, badge: 'Most popular',
    tagline: 'For teams actively winning the answer.',
    limits: { brands: 3, prompts: 100, engines: 5, daily: true },
    feats: ['3 brands + 5 competitors each', '100 tracked prompts', '5 AI engines · daily runs', 'Change alerts on WhatsApp & email', 'Optimization playbooks', '5 team seats'],
    cta: 'Start Growth',
  },
  {
    id: 'pro', name: 'Pro', monthly: 29999,
    tagline: 'For agencies & multi-brand companies.',
    limits: { brands: 10, prompts: 250, engines: 7, daily: true },
    feats: ['10 brands / client workspaces', '250 tracked prompts', 'All 7 AI engines · daily runs', 'API + Looker/Sheets export', 'White-label client reports', 'Unlimited seats'],
    cta: 'Start Pro',
  },
];

export const PROMPT_PACK = { size: 50, price: 2499 }; // add-on

export type Managed = { id: string; name: string; price: number | null; unit: string; tagline: string; feats: string[]; badge?: string; cta: string };

export const MANAGED: Managed[] = [
  {
    id: 'sprint', name: 'GEO Sprint', price: 49999, unit: 'one-time',
    tagline: '30 days to fix what AI gets wrong about you.',
    feats: ['Deep audit: 50 prompts × 7 engines', 'Entity, schema & FAQ fixes shipped', '6 answer-ready pages rewritten', 'Before / after visibility report'],
    cta: 'Book a sprint',
  },
  {
    id: 'essential', name: 'Managed Essential', price: 49999, unit: '/mo',
    tagline: 'Done-for-you GEO for a single category.',
    feats: ['Growth platform included', '4 GEO-optimized pieces / month', 'Schema & entity upkeep', 'Monthly strategy call + report'],
    cta: 'Talk to SBBS',
  },
  {
    id: 'growthm', name: 'Managed Growth', price: 124999, unit: '/mo', badge: 'Best value',
    tagline: 'Full-funnel AI visibility, run by our team.',
    feats: ['Pro platform included', '10 pieces / month + digital PR', 'Citation building on sources AI reads', 'Bi-weekly strategist sessions', 'Competitor gap attacks'],
    cta: 'Talk to SBBS',
  },
  {
    id: 'ent', name: 'Enterprise', price: 250000, unit: '/mo onwards',
    tagline: 'Multi-brand, multi-market, integrated.',
    feats: ['Unlimited brands & markets', 'SAP / CRM / BI integrations', 'SSO, roles & audit logs', 'Dedicated pod + SLA'],
    cta: 'Contact sales',
  },
];

/** Market benchmarks shown in “Priced for India”. */
export const MARKET = [
  { who: 'Global AI-visibility tools', range: '₹2,500 – ₹42,000/mo', note: 'Tracking only, billed in USD', w: 42 },
  { who: 'Indian GEO agencies', range: '₹75,000 – ₹3,50,000/mo', note: 'Mid-market retainers', w: 100 },
  { who: 'SherrByte platform', range: '₹2,999 – ₹29,999/mo', note: 'Tracking + playbooks, in ₹ with GST invoice', w: 30, me: true },
  { who: 'SherrByte managed GEO', range: '₹49,999 – ₹1,24,999/mo', note: 'Platform + done-for-you execution', w: 52, me: true },
];

export const FAQS = [
  { q: 'What is GEO, in one line?', a: 'Generative Engine Optimization is the work of making AI assistants — ChatGPT, Gemini, Perplexity and the rest — name, quote and recommend your brand when buyers ask them for advice.' },
  { q: 'How is it different from SEO?', a: 'SEO ranks pages in a list of links. GEO earns a place inside a single written answer. The signals overlap (good content, authority), but GEO adds entity clarity, citable facts, structured data and presence on the sources the models actually read.' },
  { q: 'How fast will I see results?', a: 'Fixes to your own site and structured data usually show up in answers within 3–8 weeks, depending on the engine. Citation-led gains on third-party sources take 2–4 months. You see every movement on the dashboard.' },
  { q: 'Do you guarantee the #1 spot?', a: 'No — and be wary of anyone who does. AI answers vary by prompt, user and day. We guarantee transparent measurement and shipped work every month; the dashboard shows exactly what moved.' },
  { q: 'Are prices inclusive of GST?', a: 'All prices are in Indian rupees and exclude 18% GST. You get a proper GST invoice from SherrByte Pvt. Ltd. Annual platform plans get 2 months free.' },
  { q: 'Can I cancel anytime?', a: 'Platform plans are month-to-month — cancel whenever. Managed retainers have a 3-month minimum, because GEO work needs a full cycle to show measurable change.' },
];

export const TEAM = [
  {
    n: 'P. Jashwanth Chowhan', i: 'JC', img: '/team-jashwanth.jpg',
    r: 'Founder & CEO · Product & AI platform',
    edu: 'B.Tech CSE · IIIT Kottayam',
    bio: 'Architected SherrByte end to end — FastAPI, Supabase Postgres + pgvector, Redis streams and a Gemini → Groq LLM cascade — and ships interactive websites, motion content and brand systems for clients.',
    tags: ['Full-stack', 'AI systems', 'Product design'],
  },
  {
    n: 'Haseeb Mohammad', i: 'HM', img: '',
    r: 'Co-founder · AI engineering',
    edu: 'B.Tech CSE · IIIT Kottayam (2026)',
    bio: 'AI engineer specialising in LLM agents and RAG with LangGraph, LangChain and MCP. Built a vision-first PDF-to-XML ingestion pipeline with Gemini and Pydantic structured outputs as an AI Engineering Intern at Ondevice IT Solutions.',
    tags: ['LLM agents', 'RAG', 'Structured outputs'],
  },
];

export const CLIENTS = [
  { n: 'The Founder Mafia', u: 'https://thefoundermafia.com', d: 'thefoundermafia.com' },
  { n: 'SGW Prominance', u: 'https://www.sgwprominance.com', d: 'sgwprominance.com' },
];
