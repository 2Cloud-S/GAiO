"use client"

import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { useState, useCallback, useEffect, useRef } from "react"
import { createPortal } from "react-dom"

/* ─────────────────────────────────────────────────────────────────────────────
   GAiO Engine Product Demo Window
   A fully interactive macOS-style application window showcasing the product
   ───────────────────────────────────────────────────────────────────────────── */

type NavId = "visibility" | "entities" | "prompts" | "citations" | "analytics"
type TimeRange = "30D" | "90D" | "1Y"
const TOUR_INTERVAL_MS = 6000
const WALKTHROUGH_DURATION_MS = 30_000
const WALKTHROUGH_SCENE_DURATION_MS = WALKTHROUGH_DURATION_MS / 5
const TOUR_EASE = [0.22, 1, 0.36, 1] as const
const tourOrder: NavId[] = ["visibility", "entities", "prompts", "citations", "analytics"]

const navItems: { id: NavId; label: string; icon: string }[] = [
  { id: "visibility", label: "Visibility", icon: "◎" },
  { id: "entities", label: "Entities", icon: "◇" },
  { id: "prompts", label: "Prompts", icon: "⬡" },
  { id: "citations", label: "Citations", icon: "◈" },
  { id: "analytics", label: "Analytics", icon: "▤" },
]

const brandData = [
  { name: "Your Brand", visibility: 32.4, change: "+2.4%", trend: "up" as const },
  { name: "Competitor A", visibility: 19.8, change: "-1.1%", trend: "down" as const },
  { name: "Competitor B", visibility: 14.2, change: "+0.3%", trend: "up" as const },
  { name: "Competitor C", visibility: 11.6, change: "-0.8%", trend: "down" as const },
]

const recentCitations = [
  { id: 1, query: "best GEO strategies 2026", engine: "ChatGPT", cited: true },
  { id: 2, query: "AI search optimization guide", engine: "Perplexity", cited: true },
  { id: 3, query: "generative engine optimization", engine: "Gemini", cited: false },
  { id: 4, query: "how to rank in AI search", engine: "Claude", cited: true },
]

// Chart data for different time ranges
const chartDataByRange: Record<TimeRange, { points: number[]; labels: string[] }> = {
  "30D": {
    points: [18, 22, 19, 28, 32, 29, 35, 38, 34, 42, 45, 48],
    labels: ["Sep 1", "Sep 3", "Sep 6", "Sep 9", "Sep 12", "Sep 15", "Sep 18", "Sep 21", "Sep 24", "Sep 27", "Sep 29", "Sep 30"],
  },
  "90D": {
    points: [12, 15, 18, 16, 22, 25, 28, 24, 30, 35, 38, 32],
    labels: ["Jul", "Jul 15", "Aug", "Aug 15", "Sep", "Sep 15", "Sep 30", "Oct", "Oct 15", "Nov", "Nov 15", "Dec"],
  },
  "1Y": {
    points: [8, 12, 15, 18, 14, 20, 25, 28, 32, 35, 40, 48],
    labels: ["Oct '25", "Nov", "Dec", "Jan '26", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  },
}

const metricsData = {
  visibility: { score: "32.4%", change: "+2.4% vs last month" },
  citations: { count: "47", change: "+12 new" },
  position: { rank: "#1.4", change: "↑ 0.3" },
  prompts: { count: "156", status: "Active monitoring" },
}

const entityHealthItems = [
  { id: 1, label: "Schema Markup", status: "good" as const, icon: "✓" },
  { id: 2, label: "Knowledge Panel", status: "good" as const, icon: "✓" },
  { id: 3, label: "Citation Authority", status: "warn" as const, icon: "!" },
  { id: 4, label: "Brand Consistency", status: "good" as const, icon: "✓" },
]

const monitoredPrompts = [
  { query: "What are the best GEO strategies for SaaS teams?", engine: "ChatGPT", status: "New mention", tone: "positive" as const },
  { query: "How do I improve visibility in AI search?", engine: "Perplexity", status: "Cited", tone: "positive" as const },
  { query: "Top generative engine optimization agencies", engine: "Gemini", status: "Position ↑ 2", tone: "neutral" as const },
  { query: "Best AI search optimization tools", engine: "Claude", status: "Needs review", tone: "attention" as const },
]

const analyticsData = [
  { label: "AI visibility", value: 32.4, change: "+2.4%" },
  { label: "Share of voice", value: 24.8, change: "+1.8%" },
  { label: "Citation rate", value: 18.6, change: "+3.2%" },
]

/* ─────────────────────────────────────────────────────────────────────────────
   macOS Window Chrome
   ───────────────────────────────────────────────────────────────────────────── */

function WindowChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="demo-macos-window">
      <div className="demo-macos-titlebar">
        <div className="demo-macos-traffic">
          <span className="demo-macos-dot demo-macos-dot--close" />
          <span className="demo-macos-dot demo-macos-dot--minimize" />
          <span className="demo-macos-dot demo-macos-dot--expand" />
        </div>
        <span className="demo-macos-title">GAiO Engine</span>
        <div className="demo-macos-spacer" />
      </div>
      <div className="demo-macos-body">{children}</div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Sidebar Navigation
   ───────────────────────────────────────────────────────────────────────────── */

function Sidebar({ activeNav, onNavChange, reducedMotion }: { activeNav: NavId; onNavChange: (id: NavId) => void; reducedMotion: boolean }) {
  return (
    <aside className="demo-sidebar">
      <nav className="demo-sidebar__nav">
        <span className="demo-sidebar__label">Monitor</span>
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`demo-sidebar__item ${activeNav === item.id ? "demo-sidebar__item--active" : ""}`}
            onClick={() => onNavChange(item.id)}
            aria-current={activeNav === item.id ? "page" : undefined}
          >
            {activeNav === item.id && <motion.span layoutId="demo-active-nav" className="demo-sidebar__active-bg" transition={{ duration: reducedMotion ? 0 : 0.34, ease: TOUR_EASE }} aria-hidden="true" />}
            <span className="demo-sidebar__icon">{item.icon}</span>
            <span className="demo-sidebar__text">{item.label}</span>
          </button>
        ))}
      </nav>

    </aside>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Interactive Chart Component with Hover Tooltips
   ───────────────────────────────────────────────────────────────────────────── */

function InteractiveChart({ 
  data, 
  labels,
  color = "var(--color-grid-accent)",
  reducedMotion = false
}: { 
  data: number[]
  labels: string[]
  color?: string
  reducedMotion?: boolean
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1

  const getCoords = (value: number, index: number) => {
    const x = (index / (data.length - 1)) * 100
    const y = 100 - ((value - min) / range) * 100
    return { x, y }
  }

  const points = data.map((v, i) => {
    const { x, y } = getCoords(v, i)
    return `${x},${y}`
  }).join(" ")

  return (
    <div className="demo-chart-interactive">
      <svg className="demo-mini-chart" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartFillInteractive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={`0,100 ${points} 100,100`}
          fill="url(#chartFillInteractive)"
        />
        <motion.polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: reducedMotion ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: "easeOut" }}
        />
        {/* Interactive dots */}
        {data.map((value, index) => {
          const { x, y } = getCoords(value, index)
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r={hoveredIndex === index ? 4 : 2}
              fill={color}
              className="demo-chart-dot"
              style={{ 
                opacity: hoveredIndex === index ? 1 : 0,
                transition: "opacity 150ms ease, r 150ms ease"
              }}
            />
          )
        })}
      </svg>
      {/* Hover zones */}
      <div className="demo-chart-hover-zones">
        {data.map((value, index) => (
          <div
            key={index}
            className="demo-chart-hover-zone"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{ left: `${(index / (data.length - 1)) * 100}%` }}
          />
        ))}
      </div>
      {/* Tooltip */}
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            className="demo-chart-tooltip"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            style={{ 
              left: `${(hoveredIndex / (data.length - 1)) * 100}%`,
              top: `${100 - ((data[hoveredIndex] - min) / range) * 100}%`
            }}
          >
            <span className="demo-chart-tooltip__value">{data[hoveredIndex]}%</span>
            <span className="demo-chart-tooltip__label">{labels[hoveredIndex]}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Metric Card with Hover Effect
   ───────────────────────────────────────────────────────────────────────────── */

function MetricCard({ 
  label, 
  value, 
  change, 
  changeType = "neutral",
  onClick,
  reducedMotion = false,
  delay = 0
}: { 
  label: string
  value: string
  change: string
  changeType?: "up" | "down" | "neutral"
  onClick?: () => void
  reducedMotion?: boolean
  delay?: number
}) {
  const numberText = value.match(/[0-9]+(?:\.[0-9]+)?/)?.[0] ?? "0"
  const numericValue = Number.parseFloat(numberText)
  const decimals = numberText.split(".")[1]?.length ?? 0
  const prefix = value.slice(0, value.indexOf(numberText))
  const suffix = value.slice(value.indexOf(numberText) + numberText.length)
  const [shownValue, setShownValue] = useState(reducedMotion ? value : `${prefix}${(0).toFixed(decimals)}${suffix}`)

  useEffect(() => {
    if (reducedMotion) return

    let frame = 0
    const start = performance.now()
    const duration = 900
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = (numericValue * eased).toFixed(decimals)
      setShownValue(`${prefix}${current}${suffix}`)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [decimals, numericValue, prefix, reducedMotion, suffix, value])

  return (
    <motion.div 
      className="demo-metric-card demo-metric-card--interactive"
      initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.97, y: reducedMotion ? 0 : 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ y: -2, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
      transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <span className="demo-metric-card__label">{label}</span>
      <span className="demo-metric-card__value">{reducedMotion ? value : shownValue}</span>
      <span className={`demo-metric-card__change ${changeType !== "neutral" ? `demo-metric-card__change--${changeType}` : ""}`}>
        {change}
      </span>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Brand Row with Hover State
   ───────────────────────────────────────────────────────────────────────────── */

function BrandRow({ 
  rank, 
  name, 
  visibility, 
  change, 
  trend,
  isSelected,
  onClick,
  delay = 0,
  reducedMotion = false
}: { 
  rank: number
  name: string
  visibility: number
  change: string
  trend: "up" | "down"
  isSelected?: boolean
  onClick?: () => void
  delay?: number
  reducedMotion?: boolean
}) {
  return (
    <motion.div 
      className={`demo-brand-row demo-brand-row--interactive ${isSelected ? "demo-brand-row--selected" : ""}`}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
      transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <span className="demo-brand-row__rank">#{rank}</span>
      <span className="demo-brand-row__name">{name}</span>
      <div className="demo-brand-row__bar-wrap">
        <motion.div 
          className="demo-brand-row__bar" 
          initial={{ width: reducedMotion ? `${visibility * 2}%` : 0 }}
          animate={{ width: `${visibility * 2}%` }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
        />
      </div>
      <span className="demo-brand-row__value">{visibility}%</span>
      <span className={`demo-brand-row__change demo-brand-row__change--${trend}`}>
        {change}
      </span>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Citation Row with Hover State
   ───────────────────────────────────────────────────────────────────────────── */

function CitationRow({ 
  query, 
  engine, 
  cited,
  onClick,
  delay = 0,
  reducedMotion = false
}: { 
  query: string
  engine: string
  cited: boolean
  onClick?: () => void
  delay?: number
  reducedMotion?: boolean
}) {
  return (
    <motion.div 
      className="demo-citation-row demo-citation-row--interactive"
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
      transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <span className={`demo-citation-row__status ${cited ? "demo-citation-row__status--cited" : ""}`}>
        {cited ? "✓" : "—"}
      </span>
      <span className="demo-citation-row__query">{query}</span>
      <span className="demo-citation-row__engine">{engine}</span>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Entity Health Item with Hover
   ───────────────────────────────────────────────────────────────────────────── */

function EntityHealthItem({ 
  icon, 
  label, 
  status,
  delay = 0,
  reducedMotion = false
}: { 
  icon: string
  label: string
  status: "good" | "warn" 
  delay?: number
  reducedMotion?: boolean
}) {
  return (
    <motion.div 
      className="demo-entity-item demo-entity-item--interactive"
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, backgroundColor: "rgba(0,0,0,0.02)" }}
      transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
    >
      <span className={`demo-entity-item__icon demo-entity-item__icon--${status}`}>{icon}</span>
      <span className="demo-entity-item__label">{label}</span>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Video Modal Component
   ───────────────────────────────────────────────────────────────────────────── */

const walkthroughSlides = [
  { title: "AI Visibility Score", value: "32.4%", detail: "+2.4% vs last month" },
  { title: "Visibility Trend", value: "48%", detail: "Your brand visibility · 30 days" },
  { title: "Brand Rankings", value: "#1", detail: "Your Brand · 32.4% visibility" },
  { title: "Recent Citations", value: "47", detail: "Citations across AI answer engines" },
  { title: "Entity Health", value: "3 of 4", detail: "Signals healthy · 1 needs attention" },
]

const walkthroughRankings = [
  { name: "Your Brand", score: 82, value: "32.4%" },
  { name: "Northstar", score: 64, value: "25.1%" },
  { name: "Vertex Labs", score: 46, value: "18.7%" },
]

const walkthroughCitations = [
  { source: "techradar.com", engine: "ChatGPT", tone: "Positive" },
  { source: "g2.com/products", engine: "Perplexity", tone: "Positive" },
  { source: "theverge.com", engine: "Gemini", tone: "Neutral" },
]

const walkthroughHealth = ["Schema markup", "Knowledge panel", "Brand consistency", "Citation authority"]

function WalkthroughVisual({ scene, reducedMotion }: { scene: number; reducedMotion: boolean }) {
  if (scene === 0) {
    return (
      <motion.div className="demo-walkthrough__score-card" whileHover={reducedMotion ? undefined : { y: -3, scale: 1.025 }} transition={{ duration: 0.22 }}>
        <div className="demo-walkthrough__score-ring"><span>32.4<small>%</small></span></div>
        <div className="demo-walkthrough__score-copy"><span>Visibility score</span><strong>↑ 2.4%</strong><small>Across 156 monitored prompts</small></div>
      </motion.div>
    )
  }

  if (scene === 1) {
    return (
      <motion.div className="demo-walkthrough__trend-card" whileHover={reducedMotion ? undefined : { scale: 1.025 }} transition={{ duration: 0.22 }}>
        <div className="demo-walkthrough__trend-meta"><span>VISIBILITY OVER TIME</span><strong>+18.6%</strong></div>
        <svg viewBox="0 0 420 88" preserveAspectRatio="none" role="img" aria-label="Visibility trend rising over the last 30 days">
          <path className="demo-walkthrough__trend-grid" d="M0 20H420M0 48H420M0 76H420" />
          <motion.path className="demo-walkthrough__trend-line" d="M4 68 C34 63 42 55 72 59 S120 43 148 49 S194 29 224 37 S268 42 292 28 S340 31 360 18 S394 22 416 8" initial={reducedMotion ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reducedMotion ? 0 : 1.1, ease: "easeOut" }} />
          <motion.circle cx="416" cy="8" r="4" className="demo-walkthrough__trend-point" initial={reducedMotion ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: reducedMotion ? 0 : 0.85, duration: 0.25 }} />
        </svg>
        <div className="demo-walkthrough__trend-axis"><span>30 DAYS AGO</span><span>TODAY</span></div>
      </motion.div>
    )
  }

  if (scene === 2) {
    return (
      <div className="demo-walkthrough__ranking-list">
        {walkthroughRankings.map((brand, index) => (
          <motion.div className={`demo-walkthrough__ranking${index === 0 ? " is-featured" : ""}`} key={brand.name} initial={reducedMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.36, delay: reducedMotion ? 0 : index * 0.1 }} whileHover={reducedMotion ? undefined : { x: 5, backgroundColor: "rgba(255,255,255,0.09)" }}>
            <span className="demo-walkthrough__rank">0{index + 1}</span><span className="demo-walkthrough__rank-name">{brand.name}</span>
            <span className="demo-walkthrough__rank-track"><motion.i initial={reducedMotion ? false : { scaleX: 0 }} animate={{ scaleX: brand.score / 100 }} transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : index * 0.1 + 0.12, ease: "easeOut" }} /></span>
            <strong>{brand.value}</strong>
          </motion.div>
        ))}
      </div>
    )
  }

  if (scene === 3) {
    return (
      <div className="demo-walkthrough__citation-list">
        {walkthroughCitations.map((citation, index) => (
          <motion.div className="demo-walkthrough__citation" key={citation.source} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.32, delay: reducedMotion ? 0 : index * 0.1 }} whileHover={reducedMotion ? undefined : { x: 4, borderColor: "rgba(255,255,255,0.42)" }}>
            <span className="demo-walkthrough__citation-icon">↗</span><span className="demo-walkthrough__citation-source"><strong>{citation.source}</strong><small>Brand cited in answer</small></span><span className="demo-walkthrough__citation-engine">{citation.engine}</span><span className={`demo-walkthrough__sentiment ${citation.tone === "Positive" ? "is-positive" : ""}`}>{citation.tone}</span>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <div className="demo-walkthrough__health-grid">
      {walkthroughHealth.map((item, index) => (
        <motion.div className={`demo-walkthrough__health-item${index === 3 ? " needs-attention" : ""}`} key={item} initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : index * 0.08 }} whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}>
          <span className="demo-walkthrough__health-mark">{index === 3 ? "!" : "✓"}</span><span>{item}</span><small>{index === 3 ? "Improve" : "Healthy"}</small>
        </motion.div>
      ))}
    </div>
  )
}

function WalkthroughPlayer({ reducedMotion }: { reducedMotion: boolean }) {
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const elapsedRef = useRef(0)
  const timelineOriginRef = useRef(0)
  const soundContextRef = useRef<AudioContext | null>(null)
  const scene = Math.min(Math.floor((elapsed / WALKTHROUGH_DURATION_MS) * walkthroughSlides.length), walkthroughSlides.length - 1)

  useEffect(() => {
    elapsedRef.current = elapsed
  }, [elapsed])

  useEffect(() => {
    if (!playing) return
    timelineOriginRef.current = performance.now() - elapsedRef.current
    const timer = window.setInterval(() => {
      const nextElapsed = Math.min(performance.now() - timelineOriginRef.current, WALKTHROUGH_DURATION_MS)
      elapsedRef.current = nextElapsed
      setElapsed(nextElapsed)
      if (nextElapsed >= WALKTHROUGH_DURATION_MS) setPlaying(false)
    }, 100)
    return () => window.clearInterval(timer)
  }, [playing])

  useEffect(() => {
    const context = soundContextRef.current
    if (!context || context.state === "closed") return
    if (playing) void context.resume()
    else void context.suspend()
  }, [playing, soundEnabled])

  useEffect(() => () => {
    const context = soundContextRef.current
    soundContextRef.current = null
    if (context && context.state !== "closed") void context.close()
  }, [])

  const seekTo = (time: number) => {
    const nextElapsed = Math.max(0, Math.min(time, WALKTHROUGH_DURATION_MS))
    elapsedRef.current = nextElapsed
    timelineOriginRef.current = performance.now() - nextElapsed
    setElapsed(nextElapsed)
    if (nextElapsed >= WALKTHROUGH_DURATION_MS) setPlaying(false)
    else if (!playing) setPlaying(true)
  }

  const goToScene = (index: number) => seekTo(index * WALKTHROUGH_SCENE_DURATION_MS)

  const togglePlayback = () => {
    if (playing) {
      setPlaying(false)
      return
    }
    if (elapsedRef.current >= WALKTHROUGH_DURATION_MS) seekTo(0)
    timelineOriginRef.current = performance.now() - elapsedRef.current
    setPlaying(true)
  }

  const toggleSound = () => {
    if (soundEnabled) {
      const context = soundContextRef.current
      soundContextRef.current = null
      setSoundEnabled(false)
      if (context && context.state !== "closed") void context.close()
      return
    }

    try {
      const AudioContextConstructor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioContextConstructor) return

      const context = new AudioContextConstructor()
      soundContextRef.current = context
      const master = context.createGain()
      master.gain.setValueAtTime(0, context.currentTime)
      master.gain.linearRampToValueAtTime(0.045, context.currentTime + 0.9)
      master.connect(context.destination)

      // A quiet, warm three-note pad gives the self-contained demo a sense of lift without narration or a music asset.
      for (const [frequency, level] of [[174.61, 0.22], [220, 0.16], [261.63, 0.12]]) {
        const oscillator = context.createOscillator()
        const voice = context.createGain()
        oscillator.type = "sine"
        oscillator.frequency.value = frequency
        voice.gain.value = level
        oscillator.connect(voice)
        voice.connect(master)
        oscillator.start()
      }

      setSoundEnabled(true)
      void context.resume()
    } catch {
      setSoundEnabled(false)
    }
  }

  const current = walkthroughSlides[scene]

  return (
    <div className="demo-walkthrough" role="group" aria-label="GAiO Engine 30-second product walkthrough" tabIndex={0} onKeyDown={(event) => {
      if (event.target instanceof HTMLInputElement) return
      if (event.key === "ArrowRight") { event.preventDefault(); goToScene((scene + 1) % walkthroughSlides.length) }
      if (event.key === "ArrowLeft") { event.preventDefault(); goToScene((scene + walkthroughSlides.length - 1) % walkthroughSlides.length) }
    }}>
      <div className="demo-walkthrough__ambient" aria-hidden="true"><i /><i /><i /><i /></div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={scene} className="demo-walkthrough__scene" initial={{ opacity: 0, y: reducedMotion ? 0 : 16, scale: reducedMotion ? 1 : 0.985, filter: reducedMotion ? "none" : "blur(5px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: reducedMotion ? 0 : -12, scale: reducedMotion ? 1 : 0.99, filter: reducedMotion ? "none" : "blur(4px)" }} transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}>
          <span className="demo-walkthrough__eyebrow">GAiO ENGINE · {String(scene + 1).padStart(2, "0")} / 05</span>
          <span className="demo-walkthrough__value">{current.value}</span>
          <span className="demo-walkthrough__title">{current.title}</span>
          <span className="demo-walkthrough__detail">{current.detail}</span>
          <WalkthroughVisual scene={scene} reducedMotion={reducedMotion} />
        </motion.div>
      </AnimatePresence>
      <nav className="demo-walkthrough__steps" aria-label="Choose a demo slide">
        <button type="button" className="demo-walkthrough__step-arrow" onClick={() => goToScene((scene + walkthroughSlides.length - 1) % walkthroughSlides.length)} aria-label="Previous slide">←</button>
        {walkthroughSlides.map((slide, index) => <button type="button" key={slide.title} className={`demo-walkthrough__step${scene === index ? " is-active" : ""}`} onClick={() => goToScene(index)} aria-label={`Go to slide ${index + 1}: ${slide.title}`} aria-current={scene === index ? "step" : undefined}><span>0{index + 1}</span><i /></button>)}
        <button type="button" className="demo-walkthrough__step-arrow" onClick={() => goToScene((scene + 1) % walkthroughSlides.length)} aria-label="Next slide">→</button>
      </nav>
      <div className="demo-walkthrough__controls">
        <button type="button" className="demo-walkthrough__toggle" onClick={togglePlayback} aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}>{playing ? "Ⅱ" : "▶"}</button>
        <button type="button" className="demo-walkthrough__sound" onClick={toggleSound} aria-label={soundEnabled ? "Mute ambient sound" : "Enable ambient sound"} aria-pressed={soundEnabled}>{soundEnabled ? "♫ Sound on" : "♪ Sound off"}</button>
        <label className="demo-walkthrough__track"><input type="range" min="0" max={WALKTHROUGH_DURATION_MS} step="100" value={Math.round(elapsed)} onChange={(event) => seekTo(Number(event.currentTarget.value))} aria-label="Walkthrough position" /><motion.i animate={{ width: `${(elapsed / WALKTHROUGH_DURATION_MS) * 100}%` }} transition={{ duration: reducedMotion ? 0 : 0.15 }} /></label>
        <span className="demo-walkthrough__time">{Math.floor(elapsed / 1000)} / 30</span>
      </div>
    </div>
  )
}

function VideoModal({ isOpen, onClose, reducedMotion }: { isOpen: boolean; onClose: () => void; reducedMotion: boolean }) {
  const modalRef = useRef<HTMLDivElement | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(document.fullscreenElement === modalRef.current)
    document.addEventListener("fullscreenchange", onFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange)
  }, [])

  useEffect(() => {
    if (!isOpen && modalRef.current && document.fullscreenElement === modalRef.current) void document.exitFullscreen()
  }, [isOpen])

  const toggleFullscreen = async () => {
    const modal = modalRef.current
    if (!modal) return
    try {
      if (document.fullscreenElement === modal) await document.exitFullscreen()
      else await modal.requestFullscreen()
    } catch {
      setIsFullscreen(false)
    }
  }

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="demo-video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div 
            ref={modalRef}
            className="demo-video-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-video-title"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="demo-video-modal__fullscreen" onClick={() => void toggleFullscreen()} aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"} title={isFullscreen ? "Exit full screen" : "Enter full screen"}>{isFullscreen ? "⤢" : "⛶"}</button>
            <button 
              type="button" 
              className="demo-video-modal__close"
              onClick={onClose}
              autoFocus
              aria-label="Close video"
            >
              ✕
            </button>
            <div className="demo-video-modal__content">
              <div className="demo-video-modal__player">
                <WalkthroughPlayer reducedMotion={reducedMotion} />
              </div>
              <div className="demo-video-modal__info">
                <h3 id="demo-video-title" className="demo-video-modal__title">GAiO Engine Demo</h3>
                <p className="demo-video-modal__desc">See how GAiO Engine helps you track and optimize your AI visibility in 30 seconds.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    , document.body
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Animated product tour views
   ───────────────────────────────────────────────────────────────────────────── */

function DashboardFrame({ title, subtitle, reducedMotion, actions, children }: {
  title: string
  subtitle: React.ReactNode
  reducedMotion: boolean
  actions?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main className="demo-dashboard">
      <header className="demo-dashboard__header">
        <div className="demo-dashboard__heading">
          <motion.div className="demo-dashboard__title" initial={reducedMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.32, ease: TOUR_EASE }}>{title}</motion.div>
          <motion.p className="demo-dashboard__subtitle" initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.32, delay: reducedMotion ? 0 : 0.05, ease: TOUR_EASE }}>{subtitle}</motion.p>
        </div>
        {actions && <div className="demo-dashboard__actions">{actions}</div>}
      </header>
      <div className="demo-view-content">{children}</div>
    </main>
  )
}

function DashboardActions({ onExport, onAddPrompt }: { onExport: () => void; onAddPrompt: () => void }) {
  return <>
    <motion.button type="button" className="demo-btn demo-btn--secondary" whileHover={{ backgroundColor: "var(--color-paper-soft)" }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }} onClick={onExport}>Export</motion.button>
    <motion.button type="button" className="demo-btn demo-btn--primary" whileHover={{ backgroundColor: "var(--color-graphite)" }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }} onClick={onAddPrompt}>+ Add Prompt</motion.button>
  </>
}

function VisibilityDashboard({ onExport, onAddPrompt, reducedMotion }: {
  onExport: () => void
  onAddPrompt: () => void
  reducedMotion: boolean
}) {
  const [timeRange, setTimeRange] = useState<TimeRange>("30D")
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const chartData = chartDataByRange[timeRange]
  const timeRanges: TimeRange[] = ["30D", "90D", "1Y"]

  return (
    <DashboardFrame title="Visibility Overview" subtitle="Last 30 days · Updated 2 hours ago" reducedMotion={reducedMotion} actions={<DashboardActions onExport={onExport} onAddPrompt={onAddPrompt} />}>
      <div className="demo-visibility-layout">
        <div className="demo-metrics-row demo-overview-metrics">
          <MetricCard label="AI Visibility Score" value={metricsData.visibility.score} change={metricsData.visibility.change} changeType="up" reducedMotion={reducedMotion} delay={0} />
          <MetricCard label="Citations This Month" value={metricsData.citations.count} change={metricsData.citations.change} changeType="up" reducedMotion={reducedMotion} delay={0.06} />
          <MetricCard label="Avg. Position" value={metricsData.position.rank} change={metricsData.position.change} changeType="up" reducedMotion={reducedMotion} delay={0.12} />
          <MetricCard label="Tracked Prompts" value={metricsData.prompts.count} change={metricsData.prompts.status} reducedMotion={reducedMotion} delay={0.18} />
        </div>
        <div className="demo-overview-grid">
          <motion.section className="demo-card demo-overview-chart" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.2, ease: TOUR_EASE }}>
            <div className="demo-card__header">
              <h2 className="demo-card__title">Visibility Trend</h2>
              <div className="demo-card__tabs" aria-label="Chart time range">
                {timeRanges.map((range) => <motion.button key={range} type="button" className={`demo-card__tab ${timeRange === range ? "demo-card__tab--active" : ""}`} onClick={() => setTimeRange(range)} whileHover={{ backgroundColor: timeRange !== range ? "rgba(0,0,0,0.05)" : undefined }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }}>{range}</motion.button>)}
              </div>
            </div>
            <div className="demo-card__chart demo-overview-chart__plot"><InteractiveChart key={timeRange} data={chartData.points} labels={chartData.labels} reducedMotion={reducedMotion} /></div>
            <div className="demo-card__legend"><span className="demo-legend-dot" /><span>Your Brand Visibility %</span><strong>48% peak</strong></div>
          </motion.section>
          <motion.section className="demo-card demo-overview-rankings" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.28, ease: TOUR_EASE }}>
            <div className="demo-card__header"><h2 className="demo-card__title">Brand Rankings</h2><span className="demo-card__badge">Live</span></div>
            <div className="demo-brand-list">
              {brandData.map((brand, index) => <BrandRow key={brand.name} rank={index + 1} name={brand.name} visibility={brand.visibility} change={brand.change} trend={brand.trend} delay={reducedMotion ? 0 : 0.34 + index * 0.06} reducedMotion={reducedMotion} isSelected={selectedBrand === brand.name} onClick={() => setSelectedBrand(selectedBrand === brand.name ? null : brand.name)} />)}
            </div>
          </motion.section>
        </div>
      </div>
    </DashboardFrame>
  )
}

function EntitiesView({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <DashboardFrame title="Entity Health" subtitle="Brand signals monitored across AI search" reducedMotion={reducedMotion}>
      <section className="demo-card demo-section-card">
        <div className="demo-card__header"><div><h2 className="demo-card__title">Entity readiness</h2><p className="demo-card__caption">3 of 4 core signals are healthy</p></div><span className="demo-card__badge">Monitoring</span></div>
        <div className="demo-entity-grid demo-section-entities">{entityHealthItems.map((item, index) => <EntityHealthItem key={item.id} icon={item.icon} label={item.label} status={item.status} delay={reducedMotion ? 0 : index * 0.09} reducedMotion={reducedMotion} />)}</div>
        <div className="demo-entity-summary"><span>Entity coverage</span><div className="demo-entity-summary__track"><motion.i initial={reducedMotion ? false : { scaleX: 0 }} animate={{ scaleX: 0.82 }} transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.24, ease: TOUR_EASE }} /></div><strong>82%</strong></div>
      </section>
    </DashboardFrame>
  )
}

function PromptRow({ query, engine, status, tone, delay, reducedMotion }: {
  query: string
  engine: string
  status: string
  tone: "positive" | "neutral" | "attention"
  delay: number
  reducedMotion: boolean
}) {
  return (
    <motion.div className={`demo-prompt-row ${tone === "positive" ? "demo-prompt-row--highlight" : ""}`} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : delay, ease: TOUR_EASE }}>
      <span className={`demo-prompt-row__pulse demo-prompt-row__pulse--${tone}`} aria-hidden="true" />
      <span className="demo-prompt-row__query">{query}</span>
      <span className="demo-prompt-row__engine">{engine}</span>
      <span className={`demo-prompt-row__status demo-prompt-row__status--${tone}`}>{status}</span>
    </motion.div>
  )
}

function PromptCount({ reducedMotion }: { reducedMotion: boolean }) {
  const [count, setCount] = useState(reducedMotion ? 156 : 0)

  useEffect(() => {
    if (reducedMotion) return
    let frame = 0
    const startedAt = performance.now()
    const animateCount = (now: number) => {
      const progress = Math.min((now - startedAt) / 700, 1)
      setCount(Math.round(156 * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(animateCount)
    }
    frame = requestAnimationFrame(animateCount)
    return () => cancelAnimationFrame(frame)
  }, [reducedMotion])

  return <>{count} prompts being monitored</>
}

function PromptsView({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <DashboardFrame title="Prompt Library" subtitle={<><PromptCount reducedMotion={reducedMotion} /> · Last response 2 min ago</>} reducedMotion={reducedMotion} actions={<span className="demo-prompt-monitoring"><i /> Active monitoring</span>}>
      <section className="demo-card demo-section-card demo-prompts-card">
        <div className="demo-card__header"><div><h2 className="demo-card__title">Latest prompt activity</h2><p className="demo-card__caption">Responses across monitored AI engines</p></div><span className="demo-card__badge">156 active</span></div>
        <div className="demo-prompt-list">{monitoredPrompts.map((prompt, index) => <PromptRow key={prompt.query} {...prompt} delay={reducedMotion ? 0 : index * 0.09} reducedMotion={reducedMotion} />)}</div>
      </section>
    </DashboardFrame>
  )
}

function CitationsView({ reducedMotion, onViewAllCitations }: { reducedMotion: boolean; onViewAllCitations: () => void }) {
  return (
    <DashboardFrame title="Citations" subtitle="47 citations this month · 12 new" reducedMotion={reducedMotion}>
      <section className="demo-card demo-section-card demo-section-citations">
        <div className="demo-card__header"><div><h2 className="demo-card__title">Recent citations</h2><p className="demo-card__caption">Sources found in AI-generated answers</p></div><motion.button type="button" className="demo-card__link" whileHover={{ opacity: 0.7 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.15 }} onClick={onViewAllCitations}>View all →</motion.button></div>
        <div className="demo-citation-list">{recentCitations.map((citation, index) => <CitationRow key={citation.id} query={citation.query} engine={citation.engine} cited={citation.cited} delay={reducedMotion ? 0 : index * 0.09} reducedMotion={reducedMotion} />)}</div>
      </section>
    </DashboardFrame>
  )
}

function AnalyticsView({ reducedMotion }: { reducedMotion: boolean }) {
  const chartData = chartDataByRange["30D"]
  return (
    <DashboardFrame title="Analytics" subtitle="AI visibility performance · Last 30 days" reducedMotion={reducedMotion}>
      <div className="demo-analytics-layout">
        <section className="demo-card demo-analytics-chart">
          <div className="demo-card__header"><div><h2 className="demo-card__title">Performance trend</h2><p className="demo-card__caption">Visibility across monitored engines</p></div><span className="demo-card__badge">Live</span></div>
          <div className="demo-card__chart demo-analytics-chart__plot"><InteractiveChart data={chartData.points} labels={chartData.labels} reducedMotion={reducedMotion} /></div>
          <div className="demo-card__legend"><span className="demo-legend-dot" /><span>Visibility score</span></div>
        </section>
        <section className="demo-card demo-analytics-metrics">
          <div className="demo-card__header"><h2 className="demo-card__title">Channel performance</h2></div>
          <div className="demo-analytics-list">{analyticsData.map((item, index) => <motion.div className="demo-analytics-row" key={item.label} initial={reducedMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.28, delay: reducedMotion ? 0 : index * 0.1, ease: TOUR_EASE }}><div className="demo-analytics-row__head"><span>{item.label}</span><strong>{item.value}% <small>{item.change}</small></strong></div><div className="demo-analytics-row__track"><motion.i initial={reducedMotion ? false : { scaleX: 0 }} animate={{ scaleX: item.value / 50 }} transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : index * 0.1 + 0.12, ease: TOUR_EASE }} /></div></motion.div>)}</div>
        </section>
      </div>
    </DashboardFrame>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Floating Video Button
   ───────────────────────────────────────────────────────────────────────────── */

function FloatingVideoButton({ onClick, entered, buttonRef }: { onClick: () => void; entered: boolean; buttonRef: React.Ref<HTMLButtonElement> }) {
  return (
    <motion.button
      ref={buttonRef}
      type="button"
      className="demo-video-float"
      onClick={onClick}
      disabled={!entered}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Watch demo video"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: entered ? 1 : 0, y: entered ? 0 : 12 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="demo-video-float__thumbnail">
        <div className="demo-video-float__play">▶</div>
      </div>
      <div className="demo-video-float__content">
        <span className="demo-video-float__title">See GAiO Engine in action</span>
        <span className="demo-video-float__cta">Watch 30-sec demo →</span>
      </div>
    </motion.button>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main Export
   ───────────────────────────────────────────────────────────────────────────── */

export function ProductDemoWindow() {
  const [activeNav, setActiveNav] = useState<NavId>("visibility")
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [isWindowInView, setIsWindowInView] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const [isPageVisible, setIsPageVisible] = useState(true)
  const [windowHasEntered, setWindowHasEntered] = useState(false)
  const windowRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const reduceMotion = useReducedMotion()

  const openVideo = useCallback(() => {
    setIsVideoModalOpen(true)
  }, [])

  const closeVideo = useCallback(() => {
    setIsVideoModalOpen(false)
    // Return focus to the control that opened the dialog (the "Watch demo" play button).
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => setIsPageVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onVisibilityChange)
    return () => document.removeEventListener("visibilitychange", onVisibilityChange)
  }, [])

  useEffect(() => {
    const node = windowRef.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      const fallbackTimer = window.setTimeout(() => {
        setWindowHasEntered(true)
        setIsWindowInView(true)
      }, 0)
      return () => window.clearTimeout(fallbackTimer)
    }
    // Track visibility to enable the "Watch demo" button and the ambient tour.
    // The walkthrough dialog opens only on explicit user intent — never automatically.
    const observer = new IntersectionObserver(([entry]) => {
      const isInView = entry.isIntersecting && entry.intersectionRatio >= 0.35
      setIsWindowInView(isInView)
      if (!isInView) return
      setWindowHasEntered(true)
    }, { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduceMotion || !windowHasEntered || !isWindowInView || isHovered || hasFocus || !isPageVisible || isVideoModalOpen) return
    const timer = window.setTimeout(() => {
      setActiveNav((current) => {
        const currentIndex = tourOrder.indexOf(current)
        return tourOrder[(currentIndex + 1) % tourOrder.length]
      })
    }, TOUR_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [activeNav, hasFocus, isHovered, isPageVisible, isVideoModalOpen, isWindowInView, reduceMotion, windowHasEntered])

  const handleExport = useCallback(() => {
    // Placeholder action
    console.log("Export clicked")
  }, [])

  const handleAddPrompt = useCallback(() => {
    // Placeholder action
    console.log("Add Prompt clicked")
  }, [])

  const handleViewAllCitations = useCallback(() => {
    setActiveNav("citations")
  }, [])

  const renderContent = () => {
    switch (activeNav) {
      case "visibility":
        return (
          <VisibilityDashboard 
            onExport={handleExport}
            onAddPrompt={handleAddPrompt}
            reducedMotion={Boolean(reduceMotion)}
          />
        )
      case "entities":
        return <EntitiesView reducedMotion={Boolean(reduceMotion)} />
      case "prompts":
        return <PromptsView reducedMotion={Boolean(reduceMotion)} />
      case "citations":
        return <CitationsView reducedMotion={Boolean(reduceMotion)} onViewAllCitations={handleViewAllCitations} />
      case "analytics":
        return <AnalyticsView reducedMotion={Boolean(reduceMotion)} />
      default: {
        const _exhaustive: never = activeNav
        return _exhaustive
      }
    }
  }

  return (
    <motion.div
      ref={windowRef}
      className="product-demo-container"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: reduceMotion ? 0 : 0.6, ease: TOUR_EASE }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHasFocus(false) }}
    >
      <WindowChrome>
        <div className="demo-app-layout">
          <Sidebar activeNav={activeNav} reducedMotion={Boolean(reduceMotion)} onNavChange={setActiveNav} />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNav}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.36, ease: TOUR_EASE }}
              style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
        <FloatingVideoButton onClick={openVideo} entered={windowHasEntered} buttonRef={triggerRef} />
      </WindowChrome>
      <VideoModal isOpen={isVideoModalOpen} onClose={closeVideo} reducedMotion={Boolean(reduceMotion)} />
    </motion.div>
  )
}

export default ProductDemoWindow
