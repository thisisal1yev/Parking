<template>
  <div class="lp dark">
    <!-- ── Atmospheric background ── -->
    <div class="lp-grid-bg" />
    <div class="lp-glow-tl" />
    <div class="lp-glow-br" />

    <!-- ════════════════════════════════
         HEADER
    ════════════════════════════════ -->
    <header class="lp-header" :class="{ 'lp-header--scrolled': scrolled }">
      <div class="lp-header-inner">
        <!-- Logo -->
        <NuxtLink to="/" class="lp-logo">
          <span class="lp-logo-icon" aria-hidden="true">P</span>
          <span class="lp-logo-text">PARKING<span class="lp-logo-accent">SYS</span></span>
        </NuxtLink>

        <!-- Nav -->
        <nav class="lp-nav" aria-label="Main navigation">
          <a href="#features" class="lp-nav-link">Features</a>
          <a href="#how-it-works" class="lp-nav-link">How It Works</a>
          <a href="#stats" class="lp-nav-link">Stats</a>
        </nav>

        <!-- CTA -->
        <div class="lp-header-cta">
          <NuxtLink to="/auth/login" class="lp-btn lp-btn--ghost">Sign In</NuxtLink>
          <NuxtLink to="/auth/register" class="lp-btn lp-btn--primary">Get Access →</NuxtLink>
        </div>

        <!-- Mobile toggle -->
        <button
          class="lp-menu-toggle"
          :aria-expanded="mobileOpen"
          aria-label="Toggle menu"
          @click="mobileOpen = !mobileOpen"
        >
          <span class="lp-burger" :class="{ 'lp-burger--open': mobileOpen }" />
        </button>
      </div>

      <!-- Mobile nav -->
      <div class="lp-mobile-nav" :class="{ 'lp-mobile-nav--open': mobileOpen }">
        <a href="#features" class="lp-mobile-link" @click="mobileOpen = false">Features</a>
        <a href="#how-it-works" class="lp-mobile-link" @click="mobileOpen = false">How It Works</a>
        <a href="#stats" class="lp-mobile-link" @click="mobileOpen = false">Stats</a>
        <NuxtLink to="/auth/login" class="lp-mobile-link">Sign In</NuxtLink>
        <NuxtLink to="/auth/register" class="lp-btn lp-btn--primary" style="margin-top:8px">Get Access →</NuxtLink>
      </div>
    </header>

    <!-- ════════════════════════════════
         HERO
    ════════════════════════════════ -->
    <section class="lp-hero">
      <!-- Live status badge -->
      <div class="lp-status-badge">
        <span class="lp-blink-dot" />
        <span class="lp-status-text">SYSTEM OPERATIONAL — 247 SPOTS MONITORED</span>
      </div>

      <div class="lp-hero-grid">
        <!-- Left: Copy -->
        <div class="lp-hero-copy">
          <div class="lp-eyebrow">PARKING MANAGEMENT SYSTEM</div>
          <h1 class="lp-h1">
            Every Spot.<br />
            Every Second.<br />
            <span class="lp-h1-accent">Under Control.</span>
          </h1>
          <p class="lp-hero-desc">
            Real-time monitoring, automated billing, and unified control of your entire parking
            infrastructure from a single dashboard.
          </p>
          <div class="lp-hero-actions">
            <NuxtLink to="/auth/register" class="lp-btn lp-btn--primary lp-btn--lg">
              <span>REQUEST ACCESS</span>
              <span class="lp-arrow" aria-hidden="true">→</span>
            </NuxtLink>
            <a href="#how-it-works" class="lp-btn lp-btn--outline lp-btn--lg">See How It Works</a>
          </div>

          <!-- Quick stats row -->
          <div class="lp-hero-stats">
            <div class="lp-qs">
              <span class="lp-qs-val">99.9%</span>
              <span class="lp-qs-lbl">UPTIME</span>
            </div>
            <div class="lp-qs-sep" aria-hidden="true" />
            <div class="lp-qs">
              <span class="lp-qs-val">&lt; 2s</span>
              <span class="lp-qs-lbl">SYNC DELAY</span>
            </div>
            <div class="lp-qs-sep" aria-hidden="true" />
            <div class="lp-qs">
              <span class="lp-qs-val">24/7</span>
              <span class="lp-qs-lbl">MONITORING</span>
            </div>
          </div>
        </div>

        <!-- Right: Parking visualizer -->
        <div class="lp-hero-visual" aria-hidden="true">
          <div class="lp-vis-card">
            <span class="lp-vc-corner lp-vc-corner--tl" />
            <span class="lp-vc-corner lp-vc-corner--tr" />
            <span class="lp-vc-corner lp-vc-corner--bl" />
            <span class="lp-vc-corner lp-vc-corner--br" />

            <div class="lp-vis-header">
              <span class="lp-vis-label">LEVEL B1 — SECTOR A</span>
              <span class="lp-vis-live"><span class="lp-blink-dot lp-blink-dot--sm" />LIVE</span>
            </div>

            <!-- Slot grid -->
            <div class="lp-slot-grid">
              <div
                v-for="n in 40"
                :key="n"
                class="lp-slot"
                :class="occupiedSlots.has(n) ? 'lp-slot--occ' : 'lp-slot--free'"
              />
            </div>

            <div class="lp-vis-legend">
              <span class="lp-leg lp-leg--free"><span />AVAILABLE ({{ 40 - occupiedSlots.size }})</span>
              <span class="lp-leg lp-leg--occ"><span />OCCUPIED ({{ occupiedSlots.size }})</span>
            </div>

            <div class="lp-vis-footer">
              <span class="lp-vis-scan">
                <span class="lp-scan-bar" />
                SCANNING...
              </span>
              <span class="lp-vis-ts">{{ currentTime }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="lp-scroll-hint" aria-hidden="true">
        <span class="lp-scroll-line" />
        <span class="lp-scroll-text">SCROLL</span>
      </div>
    </section>

    <!-- ════════════════════════════════
         FEATURES
    ════════════════════════════════ -->
    <section id="features" class="lp-section lp-features">
      <div class="lp-container">
        <div class="lp-section-hd">
          <div class="lp-eyebrow">CAPABILITIES</div>
          <h2 class="lp-h2">Built for Operators,<br /><em>Not Tourists</em></h2>
          <p class="lp-section-desc">
            Every feature engineered for the realities of managing large-scale parking infrastructure.
          </p>
        </div>

        <div class="lp-feat-grid">
          <div class="lp-feat-card" v-for="feat in features" :key="feat.id">
            <div class="lp-feat-num">{{ feat.id.toString().padStart(2, '0') }}</div>
            <div class="lp-feat-icon" aria-hidden="true">{{ feat.icon }}</div>
            <h3 class="lp-feat-title">{{ feat.title }}</h3>
            <p class="lp-feat-desc">{{ feat.desc }}</p>
            <div class="lp-feat-rule" />
            <ul class="lp-feat-tags">
              <li v-for="tag in feat.tags" :key="tag" class="lp-feat-tag">{{ tag }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ════════════════════════════════
         STATS
    ════════════════════════════════ -->
    <section id="stats" class="lp-section lp-stats-section">
      <div class="lp-container">
        <div class="lp-stats-band">
          <div class="lp-stats-label">SYSTEM PERFORMANCE</div>
          <div class="lp-big-stats">
            <div class="lp-big-stat" v-for="stat in bigStats" :key="stat.label">
              <div class="lp-big-val">{{ stat.val }}</div>
              <div class="lp-big-unit">{{ stat.unit }}</div>
              <div class="lp-big-lbl">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ════════════════════════════════
         HOW IT WORKS
    ════════════════════════════════ -->
    <section id="how-it-works" class="lp-section lp-hiw">
      <div class="lp-container">
        <div class="lp-section-hd">
          <div class="lp-eyebrow">WORKFLOW</div>
          <h2 class="lp-h2">Up and Running<br /><em>in Three Steps</em></h2>
        </div>

        <div class="lp-steps">
          <div class="lp-step" v-for="(step, i) in steps" :key="i">
            <div class="lp-step-num">{{ (i + 1).toString().padStart(2, '0') }}</div>
            <div class="lp-step-content">
              <h3 class="lp-step-title">{{ step.title }}</h3>
              <p class="lp-step-desc">{{ step.desc }}</p>
            </div>
            <div v-if="i < steps.length - 1" class="lp-step-connector" aria-hidden="true">
              <div class="lp-step-line" />
              <span>→</span>
            </div>
          </div>
        </div>

        <div class="lp-hiw-cta">
          <NuxtLink to="/auth/register" class="lp-btn lp-btn--primary lp-btn--lg">
            <span>START NOW</span>
            <span class="lp-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ════════════════════════════════
         FOOTER
    ════════════════════════════════ -->
    <footer class="lp-footer">
      <div class="lp-container">
        <div class="lp-footer-top">
          <!-- Brand -->
          <div class="lp-footer-brand">
            <div class="lp-logo lp-logo--footer">
              <span class="lp-logo-icon" aria-hidden="true">P</span>
              <span class="lp-logo-text">PARKING<span class="lp-logo-accent">SYS</span></span>
            </div>
            <p class="lp-footer-tagline">
              Monitor, control, and optimize your parking<br />infrastructure from a unified dashboard.
            </p>
            <div class="lp-footer-status">
              <span class="lp-blink-dot lp-blink-dot--sm" />
              <span>All systems operational</span>
            </div>
          </div>

          <!-- Links -->
          <div class="lp-footer-cols">
            <div class="lp-footer-col">
              <div class="lp-footer-col-title">PRODUCT</div>
              <a href="#features" class="lp-footer-link">Features</a>
              <a href="#how-it-works" class="lp-footer-link">How It Works</a>
              <a href="#stats" class="lp-footer-link">Performance</a>
            </div>
            <div class="lp-footer-col">
              <div class="lp-footer-col-title">ACCOUNT</div>
              <NuxtLink to="/auth/login" class="lp-footer-link">Sign In</NuxtLink>
              <NuxtLink to="/auth/register" class="lp-footer-link">Register</NuxtLink>
              <NuxtLink to="/auth/forgot-password" class="lp-footer-link">Reset Password</NuxtLink>
            </div>
            <div class="lp-footer-col">
              <div class="lp-footer-col-title">SYSTEM</div>
              <span class="lp-footer-meta">Version 2.4.1</span>
              <span class="lp-footer-meta">Build #4821</span>
              <span class="lp-footer-meta">Region: EU-WEST</span>
            </div>
          </div>
        </div>

        <div class="lp-footer-rule" />

        <div class="lp-footer-bottom">
          <span class="lp-copyright">© {{ new Date().getFullYear() }} ParkingSys. All rights reserved.</span>
          <div class="lp-footer-badges">
            <span class="lp-badge">ISO 27001</span>
            <span class="lp-badge">GDPR</span>
            <span class="lp-badge">SOC 2</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

useHead({
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Space+Mono:wght@400;700&display=swap',
    },
  ],
})

// ── State ──────────────────────────────────────────────────────────
const scrolled = ref(false)
const mobileOpen = ref(false)
const currentTime = ref('')

// Simulate live parking changes
const occupiedSlots = ref(new Set<number>())

function initSlots() {
  const occ = new Set<number>()
  const total = 40
  const occupied = 28
  while (occ.size < occupied) occ.add(Math.floor(Math.random() * total) + 1)
  occupiedSlots.value = occ
}

function tickSlots() {
  const set = new Set(occupiedSlots.value)
  const action = Math.random() > 0.5 ? 'add' : 'remove'
  const all = Array.from({ length: 40 }, (_, i) => i + 1)
  if (action === 'add') {
    const free = all.filter(n => !set.has(n))
    if (free.length) set.add(free[Math.floor(Math.random() * free.length)])
  } else {
    const occ = Array.from(set)
    if (occ.length) set.delete(occ[Math.floor(Math.random() * occ.length)])
  }
  occupiedSlots.value = set
}

function updateTime() {
  currentTime.value = new Date().toLocaleTimeString('en-GB', { hour12: false })
}

// ── Lifecycle ──────────────────────────────────────────────────────
onMounted(() => {
  initSlots()
  updateTime()
  const timerId = setInterval(updateTime, 1000)
  const slotId = setInterval(tickSlots, 2200)
  const scrollHandler = () => { scrolled.value = window.scrollY > 60 }
  window.addEventListener('scroll', scrollHandler, { passive: true })
  onUnmounted(() => {
    clearInterval(timerId)
    clearInterval(slotId)
    window.removeEventListener('scroll', scrollHandler)
  })
})

// ── Data ───────────────────────────────────────────────────────────
const features = [
  {
    id: 1,
    icon: '⬡',
    title: 'Real-Time Monitoring',
    desc: 'Live occupancy data from every sensor, updated in under 2 seconds. Know exactly what's happening at all times.',
    tags: ['WebSocket', 'Sub-2s latency', 'Zone alerts'],
  },
  {
    id: 2,
    icon: '◈',
    title: 'Automated Billing',
    desc: 'Session tracking from entry to exit. Automatic rate calculation, receipts, and payment processing.',
    tags: ['Auto-invoice', 'Multi-rate', 'Card & app pay'],
  },
  {
    id: 3,
    icon: '◉',
    title: 'Vehicle Registry',
    desc: 'License plate recognition linked to owner profiles, permits, and payment methods. Zero friction entry.',
    tags: ['LPR integration', 'Permit management', 'Whitelist'],
  },
  {
    id: 4,
    icon: '◫',
    title: 'Analytics & Reports',
    desc: 'Occupancy trends, revenue reports, peak-hour heatmaps. Data to optimize every square meter.',
    tags: ['CSV export', 'Heatmaps', 'Forecasting'],
  },
]

const bigStats = [
  { val: '247', unit: 'SPOTS', label: 'Under Management' },
  { val: '1.2M', unit: 'SESSIONS', label: 'Processed Annually' },
  { val: '99.9', unit: '%', label: 'System Uptime' },
  { val: '38ms', unit: 'AVG', label: 'Sensor Response' },
]

const steps = [
  {
    title: 'Connect Infrastructure',
    desc: 'Link your sensors, barriers, and payment terminals via our hardware bridge or REST API.',
  },
  {
    title: 'Configure Your Zones',
    desc: 'Map out your parking structure, set rates, define permit rules, and assign access levels.',
  },
  {
    title: 'Go Live',
    desc: 'Flip the switch. Real-time monitoring, billing, and analytics — fully operational within minutes.',
  },
]
</script>

<style scoped>
/* ═══════════════════════════════════════════════
   Variables & Reset
═══════════════════════════════════════════════ */
.lp {
  --bg:          #07070b;
  --surface:     #0d0d16;
  --surface-el:  #121220;
  --surface-hi:  #181828;
  --border:      #1a1a2c;
  --border-hi:   #232338;
  --amber:       #f59a0b;
  --amber-10:    rgba(245, 154, 11, 0.10);
  --amber-20:    rgba(245, 154, 11, 0.20);
  --amber-40:    rgba(245, 154, 11, 0.40);
  --green:       #24b36a;
  --green-10:    rgba(36, 179, 106, 0.10);
  --text:        #e2e2ee;
  --text-muted:  #525270;
  --text-dim:    #2c2c40;
  --ff-d:        'Chakra Petch', sans-serif;
  --ff-m:        'Space Mono', monospace;

  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--ff-d);
  overflow-x: hidden;
}

/* ═══════════════════════════════════════════════
   Background atmosphere
═══════════════════════════════════════════════ */
.lp-grid-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    linear-gradient(rgba(245, 154, 11, 0.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245, 154, 11, 0.018) 1px, transparent 1px);
  background-size: 56px 56px;
}

.lp-glow-tl {
  position: fixed;
  top: -300px;
  left: -100px;
  width: 800px;
  height: 800px;
  background: radial-gradient(circle, rgba(245, 154, 11, 0.04) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}

.lp-glow-br {
  position: fixed;
  bottom: -300px;
  right: -100px;
  width: 700px;
  height: 700px;
  background: radial-gradient(circle, rgba(36, 179, 106, 0.03) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}

/* ═══════════════════════════════════════════════
   HEADER
═══════════════════════════════════════════════ */
.lp-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
  border-bottom: 1px solid transparent;
}

.lp-header--scrolled {
  background: rgba(7, 7, 11, 0.88);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom-color: var(--border);
}

.lp-header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
  height: 70px;
  display: flex;
  align-items: center;
  gap: 40px;
}

/* Logo */
.lp-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.lp-logo-icon {
  width: 36px;
  height: 36px;
  background: var(--amber);
  color: #000;
  font-family: var(--ff-d);
  font-size: 20px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  flex-shrink: 0;
}

.lp-logo--footer .lp-logo-icon {
  width: 32px;
  height: 32px;
  font-size: 18px;
}

.lp-logo-text {
  font-family: var(--ff-d);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--text);
}

.lp-logo-accent { color: var(--amber); }

/* Nav */
.lp-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.lp-nav-link {
  font-family: var(--ff-m);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 3px;
  transition: color 0.2s, background 0.2s;
}

.lp-nav-link:hover {
  color: var(--text);
  background: var(--surface-el);
}

/* Header CTAs */
.lp-header-cta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

/* Mobile toggle */
.lp-menu-toggle {
  display: none;
  background: none;
  border: 1px solid var(--border-hi);
  border-radius: 4px;
  padding: 8px;
  cursor: pointer;
  margin-left: auto;
}

.lp-burger,
.lp-burger::before,
.lp-burger::after {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text);
  border-radius: 1px;
  transition: transform 0.25s, opacity 0.25s;
}

.lp-burger {
  position: relative;
}

.lp-burger::before,
.lp-burger::after {
  content: '';
  position: absolute;
  left: 0;
}

.lp-burger::before { top: -6px; }
.lp-burger::after  { top: 6px; }

.lp-burger--open { background: transparent; }
.lp-burger--open::before { transform: rotate(45deg) translate(4px, 4px); }
.lp-burger--open::after  { transform: rotate(-45deg) translate(4px, -4px); }

/* Mobile nav drawer */
.lp-mobile-nav {
  display: none;
  flex-direction: column;
  padding: 16px 32px 24px;
  background: rgba(7, 7, 11, 0.96);
  border-top: 1px solid var(--border);
  gap: 4px;
  overflow: hidden;
  max-height: 0;
  transition: max-height 0.3s ease;
}

.lp-mobile-nav--open {
  max-height: 400px;
}

.lp-mobile-link {
  font-family: var(--ff-m);
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  text-decoration: none;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
  transition: color 0.2s;
}

.lp-mobile-link:hover { color: var(--text); }

@media (max-width: 768px) {
  .lp-nav         { display: none; }
  .lp-header-cta  { display: none; }
  .lp-menu-toggle { display: block; }
  .lp-mobile-nav  { display: flex; }
  .lp-header-inner { padding: 0 20px; }
}

/* ═══════════════════════════════════════════════
   BUTTONS
═══════════════════════════════════════════════ */
.lp-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ff-d);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-decoration: none;
  border-radius: 3px;
  padding: 9px 18px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  border: 1px solid transparent;
}

.lp-btn--primary {
  background: var(--amber);
  color: #000;
  position: relative;
  overflow: hidden;
}

.lp-btn--primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  transform: translateX(-100%);
  transition: transform 0.4s;
}

.lp-btn--primary:hover::after { transform: translateX(100%); }
.lp-btn--primary:hover { background: #fbbf24; transform: translateY(-1px); box-shadow: 0 8px 24px var(--amber-20); }
.lp-btn--primary:active { transform: none; }

.lp-btn--ghost {
  background: transparent;
  color: var(--text-muted);
  border-color: transparent;
}

.lp-btn--ghost:hover { color: var(--text); background: var(--surface-el); }

.lp-btn--outline {
  background: transparent;
  color: var(--text);
  border-color: var(--border-hi);
}

.lp-btn--outline:hover { border-color: var(--amber-40); color: var(--amber); }

.lp-btn--lg {
  font-size: 13px;
  padding: 14px 28px;
  letter-spacing: 0.14em;
}

.lp-arrow {
  font-size: 14px;
  transition: transform 0.2s;
}

.lp-btn:hover .lp-arrow { transform: translateX(4px); }

/* ═══════════════════════════════════════════════
   BLINK DOT
═══════════════════════════════════════════════ */
.lp-blink-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 10px var(--green);
  animation: blink 1.6s ease-in-out infinite;
  flex-shrink: 0;
}

.lp-blink-dot--sm {
  width: 6px;
  height: 6px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.2; }
}

/* ═══════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════ */
.lp-hero {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 120px 32px 80px;
  max-width: 1200px;
  margin: 0 auto;
}

.lp-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--surface-el);
  border: 1px solid var(--border-hi);
  border-radius: 2px;
  padding: 7px 14px;
  margin-bottom: 48px;
  width: fit-content;
}

.lp-status-text {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.18em;
  color: var(--text-muted);
}

.lp-hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

@media (max-width: 900px) {
  .lp-hero-grid { grid-template-columns: 1fr; gap: 48px; }
  .lp-hero { padding-top: 100px; }
}

/* Copy */
.lp-eyebrow {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--amber);
  margin-bottom: 20px;
}

.lp-h1 {
  font-family: var(--ff-d);
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.05;
  color: var(--text);
  margin: 0 0 24px;
  animation: fadeUp 0.8s ease both;
}

.lp-h1-accent {
  color: var(--amber);
  display: block;
}

.lp-hero-desc {
  font-family: var(--ff-m);
  font-size: 13px;
  line-height: 1.9;
  color: var(--text-muted);
  margin: 0 0 36px;
  max-width: 420px;
  animation: fadeUp 0.8s 0.1s ease both;
}

.lp-hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  animation: fadeUp 0.8s 0.2s ease both;
}

/* Quick stats */
.lp-hero-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 40px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
  animation: fadeUp 0.8s 0.3s ease both;
}

.lp-qs-val {
  display: block;
  font-family: var(--ff-m);
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  line-height: 1;
  margin-bottom: 4px;
}

.lp-qs-lbl {
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.16em;
  color: var(--text-dim);
}

.lp-qs-sep {
  width: 1px;
  height: 32px;
  background: var(--border-hi);
}

/* Visual card */
.lp-hero-visual {
  animation: fadeUp 0.8s 0.25s ease both;
}

.lp-vis-card {
  background: var(--surface);
  border: 1px solid var(--border-hi);
  border-radius: 4px;
  padding: 28px;
  position: relative;
}

.lp-vc-corner {
  position: absolute;
  width: 14px;
  height: 14px;
}

.lp-vc-corner--tl { top: -1px; left: -1px; border-top: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.lp-vc-corner--tr { top: -1px; right: -1px; border-top: 2px solid var(--amber); border-right: 2px solid var(--amber); }
.lp-vc-corner--bl { bottom: -1px; left: -1px; border-bottom: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.lp-vc-corner--br { bottom: -1px; right: -1px; border-bottom: 2px solid var(--amber); border-right: 2px solid var(--amber); }

.lp-vis-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.lp-vis-label {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--text-muted);
}

.lp-vis-live {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.16em;
  color: var(--green);
}

/* Slot grid */
.lp-slot-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 5px;
  margin-bottom: 16px;
}

.lp-slot {
  aspect-ratio: 1.6;
  border-radius: 2px;
  border: 1px solid var(--border-hi);
  transition: background 0.5s, border-color 0.5s;
}

.lp-slot--free {
  background: var(--amber-10);
  border-color: rgba(245, 154, 11, 0.30);
}

.lp-slot--occ {
  background: var(--surface-el);
}

/* Legend */
.lp-vis-legend {
  display: flex;
  gap: 20px;
  margin-bottom: 16px;
}

.lp-leg {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.12em;
  color: var(--text-muted);
}

.lp-leg span {
  display: inline-block;
  width: 12px;
  height: 8px;
  border-radius: 1px;
  border: 1px solid;
}

.lp-leg--free span { background: var(--amber-10); border-color: rgba(245, 154, 11, 0.30); }
.lp-leg--occ span  { background: var(--surface-el); border-color: var(--border-hi); }

/* Vis footer */
.lp-vis-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 14px;
}

.lp-vis-scan {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.16em;
  color: var(--text-muted);
}

.lp-scan-bar {
  display: block;
  width: 40px;
  height: 3px;
  background: var(--border-hi);
  border-radius: 2px;
  position: relative;
  overflow: hidden;
}

.lp-scan-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: var(--amber);
  animation: scan 1.8s linear infinite;
}

@keyframes scan {
  to { left: 100%; }
}

.lp-vis-ts {
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.12em;
  color: var(--text-dim);
}

/* Scroll hint */
.lp-scroll-hint {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: fadeIn 1.2s 1s ease both;
}

.lp-scroll-line {
  display: block;
  width: 1px;
  height: 48px;
  background: linear-gradient(to bottom, var(--amber-40), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}

@keyframes scrollPulse {
  0%, 100% { opacity: 0.4; transform: scaleY(1); }
  50%       { opacity: 1; transform: scaleY(0.6); }
}

.lp-scroll-text {
  font-family: var(--ff-m);
  font-size: 8px;
  letter-spacing: 0.25em;
  color: var(--text-dim);
}

/* ═══════════════════════════════════════════════
   SECTIONS (shared)
═══════════════════════════════════════════════ */
.lp-section {
  position: relative;
  z-index: 1;
  padding: 100px 0;
  border-top: 1px solid var(--border);
}

.lp-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
}

.lp-section-hd {
  max-width: 560px;
  margin-bottom: 64px;
}

.lp-h2 {
  font-family: var(--ff-d);
  font-size: clamp(32px, 4vw, 52px);
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.1;
  color: var(--text);
  margin: 0 0 16px;
}

.lp-h2 em {
  color: var(--amber);
  font-style: normal;
}

.lp-section-desc {
  font-family: var(--ff-m);
  font-size: 12px;
  line-height: 1.9;
  color: var(--text-muted);
  margin: 0;
}

/* ═══════════════════════════════════════════════
   FEATURES
═══════════════════════════════════════════════ */
.lp-feat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
}

@media (max-width: 900px) {
  .lp-feat-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 540px) {
  .lp-feat-grid { grid-template-columns: 1fr; }
}

.lp-feat-card {
  background: var(--surface);
  padding: 36px 28px;
  position: relative;
  transition: background 0.25s;
}

.lp-feat-card:hover { background: var(--surface-el); }

.lp-feat-num {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--text-dim);
  margin-bottom: 20px;
}

.lp-feat-icon {
  font-size: 28px;
  color: var(--amber);
  margin-bottom: 16px;
  line-height: 1;
  display: block;
}

.lp-feat-title {
  font-family: var(--ff-d);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text);
  margin: 0 0 12px;
}

.lp-feat-desc {
  font-family: var(--ff-m);
  font-size: 11px;
  line-height: 1.8;
  color: var(--text-muted);
  margin: 0 0 20px;
}

.lp-feat-rule {
  height: 1px;
  background: var(--border-hi);
  margin-bottom: 16px;
}

.lp-feat-tags {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lp-feat-tag {
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--amber);
  background: var(--amber-10);
  border: 1px solid rgba(245, 154, 11, 0.2);
  border-radius: 2px;
  padding: 3px 8px;
}

/* ═══════════════════════════════════════════════
   STATS BAND
═══════════════════════════════════════════════ */
.lp-stats-section {
  background: var(--surface);
}

.lp-stats-band {
  text-align: center;
}

.lp-stats-label {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--amber);
  margin-bottom: 48px;
}

.lp-big-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--border-hi);
  border: 1px solid var(--border-hi);
}

@media (max-width: 700px) {
  .lp-big-stats { grid-template-columns: repeat(2, 1fr); }
}

.lp-big-stat {
  background: var(--surface);
  padding: 40px 24px;
  text-align: center;
  transition: background 0.2s;
}

.lp-big-stat:hover { background: var(--surface-el); }

.lp-big-val {
  font-family: var(--ff-d);
  font-size: clamp(36px, 5vw, 60px);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
  line-height: 1;
}

.lp-big-unit {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--amber);
  margin: 6px 0 10px;
}

.lp-big-lbl {
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.14em;
  color: var(--text-dim);
}

/* ═══════════════════════════════════════════════
   HOW IT WORKS
═══════════════════════════════════════════════ */
.lp-steps {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  align-items: start;
  gap: 0;
  margin-bottom: 56px;
}

@media (max-width: 800px) {
  .lp-steps {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .lp-step-connector { display: none !important; }
}

.lp-step {
  background: var(--surface);
  border: 1px solid var(--border-hi);
  border-radius: 3px;
  padding: 32px 28px;
  position: relative;
  transition: border-color 0.2s;
}

.lp-step:hover { border-color: var(--amber-40); }

.lp-step-num {
  font-family: var(--ff-m);
  font-size: 11px;
  letter-spacing: 0.18em;
  color: var(--amber);
  margin-bottom: 20px;
}

.lp-step-title {
  font-family: var(--ff-d);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text);
  margin: 0 0 12px;
}

.lp-step-desc {
  font-family: var(--ff-m);
  font-size: 11px;
  line-height: 1.8;
  color: var(--text-muted);
  margin: 0;
}

.lp-step-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  gap: 4px;
  color: var(--text-dim);
  font-family: var(--ff-m);
  font-size: 18px;
  align-self: center;
  margin-top: -20px;
}

.lp-step-line {
  width: 1px;
  height: 32px;
  background: var(--border-hi);
}

.lp-hiw-cta {
  text-align: center;
  padding-top: 16px;
}

/* ═══════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════ */
.lp-footer {
  position: relative;
  z-index: 1;
  border-top: 1px solid var(--border);
  padding: 64px 0 0;
}

.lp-footer-top {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 80px;
  margin-bottom: 48px;
}

@media (max-width: 800px) {
  .lp-footer-top { grid-template-columns: 1fr; gap: 40px; }
}

.lp-footer-brand {}

.lp-footer-tagline {
  font-family: var(--ff-m);
  font-size: 11px;
  line-height: 1.9;
  color: var(--text-muted);
  margin: 16px 0 20px;
}

.lp-footer-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--green);
}

/* Footer columns */
.lp-footer-cols {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

@media (max-width: 540px) {
  .lp-footer-cols { grid-template-columns: repeat(2, 1fr); }
}

.lp-footer-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lp-footer-col-title {
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.22em;
  color: var(--text-dim);
  margin-bottom: 4px;
}

.lp-footer-link {
  font-family: var(--ff-m);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s;
}

.lp-footer-link:hover { color: var(--amber); }

.lp-footer-meta {
  font-family: var(--ff-m);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--text-dim);
}

/* Footer rule */
.lp-footer-rule {
  height: 1px;
  background: var(--border);
}

/* Footer bottom */
.lp-footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  flex-wrap: wrap;
  gap: 12px;
}

.lp-copyright {
  font-family: var(--ff-m);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--text-dim);
}

.lp-footer-badges {
  display: flex;
  gap: 8px;
}

.lp-badge {
  font-family: var(--ff-m);
  font-size: 9px;
  letter-spacing: 0.14em;
  color: var(--text-muted);
  border: 1px solid var(--border-hi);
  border-radius: 2px;
  padding: 4px 8px;
}

/* ═══════════════════════════════════════════════
   Animations
═══════════════════════════════════════════════ */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
</style>
