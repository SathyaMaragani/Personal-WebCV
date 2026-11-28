import vesyn from '../assets/projects/vesyn.webp'
import ekip from '../assets/projects/ekip.webp'
import luckylook from '../assets/projects/luckylook.webp'
import aero from '../assets/projects/aero.webp'
import babuhub from '../assets/projects/babuhub.webp'
import algocity from '../assets/projects/algocity.webp'
import nsequant from '../assets/projects/nsequant.webp'
import portfolio3d from '../assets/projects/portfolio3d.webp'
import quickbite from '../assets/projects/quickbite.webp'

export const GH = 'https://github.com/SathyaMaragani'
export const EMAIL = 'sathyamaragani@gmail.com'

export type WidgetKey = 'vesyn' | 'ekip' | 'luckylook' | 'nsequant' | 'aero' | 'babuhub'

export interface Featured {
  id: string
  widget?: WidgetKey // live "signature" demo; without one the screenshot spans the scene
  title: string
  sub: string
  url?: string
  repo: string
  img?: string
  accent: string
  desc: string
  bullets: string[]
  tags: string[]
}

/** Top tier: the strongest work, each with a live site or a substantial repo. */
export const FEATURED: Featured[] = [
  {
    id: 'vesyn', widget: 'vesyn', title: 'Vesyn', sub: 'Multi-agent drug-discovery workbench',
    url: 'https://vesyn.vercel.app', repo: 'Vesyn-MSA', img: vesyn, accent: '#8fd6bd',
    desc: 'Seven agents plan and validate synthesis routes with real chemistry tools. Hindsight memory keeps what each investigation learned, so the next one starts from it instead of from scratch.',
    bullets: [
      'Orchestrator recalls earlier findings; a critic applies lessons to routes that reuse a flagged transformation',
      'Lessons are keyed by reaction template, so a recalled failure re-ranks routes and can flip the recommendation',
      'Every screenshot and number in the README comes from a real run, not a mock-up',
    ],
    tags: ['Python', 'FastAPI', 'LangGraph', 'Next.js 14', 'Hindsight'],
  },
  {
    id: 'ekip', widget: 'ekip', title: 'EKIP', sub: 'RAG knowledge platform with typo-tolerant search',
    url: 'https://ekipsearch.vercel.app', repo: 'Enterprise-Knowledge-Intelligence-Platform', img: ekip, accent: '#34d399',
    desc: "Store an organisation's documents and find them by keyword, by meaning or despite typos, while showing each person only what they may read.",
    bullets: [
      'Hybrid, semantic, keyword and fuzzy search, with KMP, Aho-Corasick and Damerau-Levenshtein written from scratch',
      'PostgreSQL, MongoDB and Qdrant share one document id, and an upload lands in all three or none',
      'Permissions are checked on every result before ranking, and Ask answers cite their passages',
    ],
    tags: ['React 19', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Qdrant', 'JWT'],
  },
  {
    id: 'nsequant', widget: 'nsequant', title: 'NSEQuant', sub: 'TinyML order-book prediction and market making',
    url: 'https://nsequant-fx.vercel.app', repo: 'NSWQuant', img: nsequant, accent: '#f59e0b',
    desc: 'An integer-only int8 model (532 B) predicts the next mid-price move from a 5-level limit order book in ~0.14 µs per tick in C. It was evaluated on NIFTY futures, FI-2010, BTC spot and ETH perpetual.',
    bullets: [
      'NSQ-MM: a prediction-driven, inventory-aware market maker (Avellaneda–Stoikov plus the forecast)',
      'Event-driven backtest with queue position, 50 ms latency and per-venue fees',
      'Live paper-trading dashboard on Bybit’s public feed; nothing ever sends an order',
    ],
    tags: ['C', 'Python', 'TinyML', 'int8', 'Jupyter'],
  },
  {
    id: 'aero', widget: 'aero', title: 'Aero', sub: '3D flight booking platform',
    url: 'https://3dflightbookingweb.vercel.app', repo: '3dflightbookingweb', img: aero, accent: '#38bdf8',
    desc: 'A cinematic flight booking platform with real-time 3D aircraft inspection, interactive cabin walking, deck exploration and fully three-dimensional seat selection.',
    bullets: [
      'Inspect the aircraft in real-time 3D before you book',
      'Walk the cabin and explore each deck',
      'Pick your seat in full 3D',
    ],
    tags: ['React', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'luckylook', widget: 'luckylook', title: 'LuckyLook', sub: 'A private AI for your Windows PC',
    repo: 'LuckyLook', img: luckylook, accent: '#a78bfa',
    desc: 'Press Ctrl+Alt+L anywhere and ask about your files, screen, clipboard and browsing. It answers from your own computer, runs locally with Ollama, and nothing leaves the machine.',
    bullets: [
      'Searches inside documents, PDFs, Office files and photos, by exact words and by meaning',
      'Acts only after Allow / Deny: opens apps, edits files, sets reminders; deleting only goes to the Recycle Bin',
      'Voice ("Hey Lucky") in English, Hindi and Telugu, in a frosted-glass Spotlight-style popup',
    ],
    tags: ['Python', 'Ollama', 'WebView2', 'Windows'],
  },
  {
    id: 'babuhub', widget: 'babuhub', title: 'Babuhub', sub: 'Interactive Java learning platform',
    url: 'https://babuhub.vercel.app', repo: 'JavaPrep', img: babuhub, accent: '#00c9a7',
    desc: 'Master Java through animated visualizations and step-by-step code execution, with a real-time memory visualizer that shows stack and heap state.',
    bullets: [
      'Animated code-visualization engine for step-by-step execution and variable tracking',
      'Real-time stack and heap visualizer, plus Mermaid.js diagrams across 9 Java topics',
      'Glassmorphism UI built with Next.js 14, Framer Motion and React Flow',
    ],
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Flow'],
  },
  {
    id: 'portfolio3d', title: '3D Portfolio', sub: 'WebGL portfolio experience',
    url: 'https://3dskportfolio.vercel.app', repo: '3dwebportfolio', img: portfolio3d, accent: '#2ee6ac',
    desc: 'A WebGL portfolio: a glowing particle field and orbit ring around the name, post-processing, and smooth scroll-driven sections.',
    bullets: [
      'React Three Fiber scene with drei helpers and post-processing',
      'GSAP and Lenis for scroll-driven motion',
      'Zustand for scene state',
    ],
    tags: ['React', 'Three.js', 'React Three Fiber', 'GSAP', 'Lenis'],
  },
]

export interface Build {
  title: string
  line: string
  url?: string
  repo: string
  img?: string
  accent: string
  tags: string[]
  kicker?: string // short label for the glass text thumbnail
}

/** The next tier. Everything else lives on GitHub. */
export const BUILDS: Build[] = [
  { title: 'NCCT ERP & LMS', kicker: 'Multi-tenant · Gov-scale', line: 'Multi-tenant ERP and multilingual LMS for a national cooperative-training network: rotating-QR attendance, SHA-256 signed certificates and a job exchange.', repo: '26087-ERP', accent: '#f472b6', tags: ['NestJS', 'React', 'PostgreSQL', 'Prisma'] },
  { title: 'RamChems', kicker: 'Local drug discovery', line: 'Draw a molecule, search a chemical library, predict solubility and plan a synthesis route, with literature evidence for each step.', repo: 'NeoChems-MSA', accent: '#8fd6bd', tags: ['Python', 'FastAPI', 'RDKit', 'React'] },
  { title: 'AlgoCity', line: 'Graph algorithms brought to life as a smart city: Dijkstra, A*, dispatch queues and transport networks.', url: 'https://sathyamaragani.github.io/AlgoCity-CFAI/', repo: 'AlgoCity-CFAI', img: algocity, accent: '#facc15', tags: ['React 19', 'TypeScript', 'SVG / Canvas'] },
  { title: 'QuickBite', line: 'Campus food ordering: watch the kitchen work in real time, then collect with a QR code.', url: 'https://quick-bite-dh.vercel.app', repo: 'QuickBite-DH', img: quickbite, accent: '#fb923c', tags: ['Next.js 15', 'Socket.IO', 'MongoDB', 'R3F'] },
  { title: 'Road Safety AI', kicker: 'Vision · Multimodal', line: 'Real-time road-hazard risk scoring that fuses DeepLabV3+ segmentation with speed and weather data.', repo: 'Multimodal-Road-Safety-Risk-Assessment-System', accent: '#ef4444', tags: ['Python', 'PyTorch', 'OpenCV'] },
]
