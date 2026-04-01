<template>
  <div class="ap dark">
    <!-- atmospheric layers -->
    <div class="ap-grid-bg" />
    <div class="ap-glow-orb" />

    <div class="ap-layout">
      <!-- ── LEFT: Brand Panel ── -->
      <aside class="ap-brand">
        <div class="ap-brand-inner">
          <!-- Giant P sign -->
          <div class="ap-psign" aria-hidden="true">P</div>

          <!-- Live indicator -->
          <div class="ap-location">
            <span class="ap-blink-dot" />
            LEVEL B1 — SECTOR A
          </div>

          <!-- System name -->
          <h2 class="ap-brand-name">
            PARKING<br />
            MANAGEMENT<br />
            SYSTEM
          </h2>

          <p class="ap-brand-desc">
            Monitor, control, and optimize your parking infrastructure from a unified dashboard.
          </p>

          <div class="ap-rule" />

          <!-- Stats -->
          <div class="ap-stats">
            <div class="ap-stat">
              <div class="ap-stat-val">247</div>
              <div class="ap-stat-lbl">TOTAL</div>
            </div>
            <div class="ap-stat">
              <div class="ap-stat-val">183</div>
              <div class="ap-stat-lbl">OCCUPIED</div>
            </div>
            <div class="ap-stat ap-stat--avail">
              <div class="ap-stat-val">64</div>
              <div class="ap-stat-lbl">FREE</div>
            </div>
          </div>

          <!-- Parking slot grid -->
          <div class="ap-slots" aria-hidden="true">
            <div
              v-for="n in 24"
              :key="n"
              class="ap-slot"
              :class="n <= 7 ? 'ap-slot--free' : 'ap-slot--occ'"
            />
          </div>

          <div class="ap-badge">AUTHORIZED PERSONNEL ONLY</div>
        </div>
      </aside>

      <!-- ── RIGHT: Form Panel ── -->
      <main class="ap-form-side">
        <div class="ap-form-box">
          <!-- Corner brackets -->
          <span class="ap-corner ap-corner--tl" aria-hidden="true" />
          <span class="ap-corner ap-corner--tr" aria-hidden="true" />
          <span class="ap-corner ap-corner--bl" aria-hidden="true" />
          <span class="ap-corner ap-corner--br" aria-hidden="true" />

          <div class="ap-form-hd">
            <div class="ap-eyebrow">AUTHENTICATION PORTAL</div>
            <h1 class="ap-h1">Welcome Back</h1>
            <p class="ap-hdesc">Enter credentials to access the management system</p>
          </div>

          <UForm :state="state" @submit="onSubmit" class="ap-form">
            <UFormField name="email" label="EMAIL ADDRESS" size="lg" class="ap-ff">
              <UInput
                v-model="state.email"
                type="email"
                placeholder="operator@parkingsys.io"
                size="lg"
                class="ap-input"
              >
                <template #leading>
                  <UIcon name="lucide-mail" class="ap-icon" />
                </template>
              </UInput>
            </UFormField>

            <UFormField name="password" label="PASSWORD" size="lg" class="ap-ff">
              <UInput
                v-model="state.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                size="lg"
                class="ap-input"
              >
                <template #leading>
                  <UIcon name="lucide-shield" class="ap-icon" />
                </template>
                <template #trailing>
                  <button
                    type="button"
                    class="ap-vis"
                    :aria-label="showPassword ? 'Hide password' : 'Show password'"
                    @click="showPassword = !showPassword"
                  >
                    <UIcon :name="showPassword ? 'lucide-eye-off' : 'lucide-eye'" />
                  </button>
                </template>
              </UInput>
            </UFormField>

            <div class="ap-extras">
              <UCheckbox v-model="state.remember" label="Keep me signed in" class="ap-chk" />
              <NuxtLink to="/auth/forgot-password" class="ap-forgot">Forgot password?</NuxtLink>
            </div>

            <button type="submit" class="ap-submit" :disabled="loading">
              <span>{{ loading ? 'VERIFYING...' : 'AUTHORIZE ACCESS' }}</span>
              <span v-if="!loading" class="ap-arrow" aria-hidden="true">→</span>
            </button>
          </UForm>

          <p class="ap-foot">
            No account?
            <NuxtLink to="/auth/register" class="ap-link">Request access</NuxtLink>
          </p>
        </div>
      </main>
    </div>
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
      href: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap',
    },
  ],
})

const loading = ref(false)
const showPassword = ref(false)
const toast = useToast()

const state = ref({ email: '', password: '', remember: false })

async function onSubmit(event: any) {
  loading.value = true
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email: event.data.email, password: event.data.password },
    })
    toast.add({ title: 'Access Granted', description: 'Welcome back.', color: 'success' })
    await navigateTo('/')
  }
  catch (error: any) {
    toast.add({
      title: 'Access Denied',
      description: error.data?.message || 'Invalid credentials.',
      color: 'error',
    })
  }
  finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* ═══════════════════════════════════════════════
   Variables & Root
═══════════════════════════════════════════════ */
.ap {
  --bg:          #07070b;
  --surface:     #0d0d16;
  --surface-el:  #121220;
  --border:      #1a1a2c;
  --border-hi:   #232338;
  --amber:       #f59a0b;
  --amber-10:    rgba(245, 154, 11, 0.10);
  --amber-20:    rgba(245, 154, 11, 0.20);
  --amber-40:    rgba(245, 154, 11, 0.40);
  --green:       #24b36a;
  --text:        #e2e2ee;
  --text-muted:  #525270;
  --text-dim:    #2c2c40;
  --ff-display:  'Chakra Petch', sans-serif;
  --ff-mono:     'Space Mono', monospace;
  --r:           3px;

  min-height: 100vh;
  background: var(--bg);
  position: relative;
  overflow: hidden;
  font-family: var(--ff-display);
}

/* ═══════════════════════════════════════════════
   Background
═══════════════════════════════════════════════ */
.ap-grid-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image:
    linear-gradient(rgba(245, 154, 11, 0.022) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245, 154, 11, 0.022) 1px, transparent 1px);
  background-size: 52px 52px;
}

.ap-glow-orb {
  position: fixed;
  top: -200px;
  left: 20%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(245, 154, 11, 0.05) 0%, transparent 65%);
  pointer-events: none;
  z-index: 0;
}

/* ═══════════════════════════════════════════════
   Layout
═══════════════════════════════════════════════ */
.ap-layout {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

@media (max-width: 768px) {
  .ap-layout { grid-template-columns: 1fr; }
  .ap-brand  { display: none; }
}

/* ═══════════════════════════════════════════════
   Brand Panel
═══════════════════════════════════════════════ */
.ap-brand {
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 44px;
  position: relative;
  overflow: hidden;
}

.ap-brand::after {
  content: '';
  position: absolute;
  bottom: -80px;
  right: -80px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, var(--amber-10) 0%, transparent 70%);
  pointer-events: none;
}

.ap-brand-inner {
  width: 100%;
  max-width: 300px;
  animation: fadeUp 0.8s ease both;
}

/* P sign */
.ap-psign {
  font-family: var(--ff-display);
  font-size: 128px;
  font-weight: 700;
  color: var(--amber);
  line-height: 0.85;
  letter-spacing: -6px;
  text-shadow: 0 0 48px var(--amber-40), 0 0 100px var(--amber-20);
  margin-bottom: 20px;
  display: block;
  position: relative;
}

.ap-psign::before {
  content: 'P';
  position: absolute;
  top: 4px;
  left: 4px;
  color: transparent;
  -webkit-text-stroke: 1px rgba(245, 154, 11, 0.2);
  pointer-events: none;
}

/* Location */
.ap-location {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ff-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--text-muted);
  margin-bottom: 28px;
}

.ap-blink-dot {
  width: 6px;
  height: 6px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 8px var(--green);
  animation: blink 1.6s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.15; }
}

.ap-brand-name {
  font-family: var(--ff-display);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.25;
  color: var(--text);
  margin: 0 0 14px;
}

.ap-brand-desc {
  font-family: var(--ff-mono);
  font-size: 11px;
  line-height: 1.9;
  color: var(--text-muted);
  margin: 0 0 24px;
}

.ap-rule {
  height: 1px;
  background: linear-gradient(90deg, var(--amber-40), transparent);
  margin-bottom: 24px;
}

/* Stats */
.ap-stats {
  display: flex;
  gap: 20px;
  margin-bottom: 24px;
}

.ap-stat { flex: 1; }

.ap-stat-val {
  font-family: var(--ff-mono);
  font-size: 24px;
  font-weight: 700;
  color: var(--text);
  line-height: 1;
  margin-bottom: 4px;
}

.ap-stat--avail .ap-stat-val { color: var(--amber); }

.ap-stat-lbl {
  font-family: var(--ff-mono);
  font-size: 9px;
  letter-spacing: 0.12em;
  color: var(--text-dim);
}

/* Slot grid */
.ap-slots {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
  margin-bottom: 24px;
}

.ap-slot {
  height: 14px;
  border-radius: 2px;
  border: 1px solid var(--border-hi);
  transition: background 0.3s;
}

.ap-slot--free {
  background: var(--amber-20);
  border-color: rgba(245, 154, 11, 0.35);
}

.ap-slot--occ {
  background: var(--surface-el);
}

/* Badge */
.ap-badge {
  font-family: var(--ff-mono);
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--text-dim);
  border: 1px solid var(--border);
  border-radius: var(--r);
  padding: 5px 10px;
  display: inline-block;
}

/* ═══════════════════════════════════════════════
   Form Panel
═══════════════════════════════════════════════ */
.ap-form-side {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 44px;
}

.ap-form-box {
  width: 100%;
  max-width: 400px;
  position: relative;
  padding: 8px;
  animation: fadeUp 0.8s 0.12s ease both;
}

/* Corner brackets */
.ap-corner {
  position: absolute;
  width: 18px;
  height: 18px;
}

.ap-corner--tl { top: 0; left: 0; border-top: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.ap-corner--tr { top: 0; right: 0; border-top: 2px solid var(--amber); border-right: 2px solid var(--amber); }
.ap-corner--bl { bottom: 0; left: 0; border-bottom: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.ap-corner--br { bottom: 0; right: 0; border-bottom: 2px solid var(--amber); border-right: 2px solid var(--amber); }

/* Form header */
.ap-form-hd { margin-bottom: 32px; }

.ap-eyebrow {
  font-family: var(--ff-mono);
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--amber);
  margin-bottom: 12px;
}

.ap-h1 {
  font-family: var(--ff-display);
  font-size: 38px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--text);
  margin: 0 0 8px;
  line-height: 1.05;
}

.ap-hdesc {
  font-family: var(--ff-mono);
  font-size: 11px;
  line-height: 1.7;
  color: var(--text-muted);
  margin: 0;
}

/* Form layout */
.ap-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ap-ff { display: flex; flex-direction: column; gap: 0; }

/* Override UFormField label */
.ap-ff :deep(label) {
  font-family: var(--ff-mono) !important;
  font-size: 10px !important;
  font-weight: 400 !important;
  letter-spacing: 0.16em !important;
  color: var(--text-muted) !important;
  margin-bottom: 6px !important;
  display: block !important;
}

/* Override UInput */
.ap-input :deep(input) {
  background: transparent !important;
  color: var(--text) !important;
  font-family: var(--ff-mono) !important;
  font-size: 13px !important;
  border: none !important;
  outline: none !important;
}

.ap-input :deep(input::placeholder) {
  color: var(--text-dim) !important;
  font-family: var(--ff-mono) !important;
}

/* Input wrapper (outer ring div) */
.ap-input :deep(> div),
.ap-input :deep([data-slot="root"]) {
  background: var(--surface-el) !important;
  border: 1px solid var(--border-hi) !important;
  border-radius: var(--r) !important;
  transition: border-color 0.2s, box-shadow 0.2s !important;
}

.ap-input :deep(> div:focus-within),
.ap-input :deep([data-slot="root"]:focus-within) {
  border-color: var(--amber) !important;
  box-shadow: 0 0 0 1px var(--amber), 0 0 20px var(--amber-10) !important;
}

/* Override ring utilities Nuxt UI adds */
.ap-input :deep([class*="ring"]) {
  --tw-ring-color: var(--border-hi) !important;
}

.ap-icon {
  color: var(--text-muted);
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.ap-vis {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  line-height: 1;
  transition: color 0.2s;
}

.ap-vis:hover { color: var(--amber); }

/* Extras row */
.ap-extras {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: -2px;
}

.ap-chk :deep(label) {
  font-family: var(--ff-mono) !important;
  font-size: 12px !important;
  color: var(--text-muted) !important;
}

.ap-forgot {
  font-family: var(--ff-mono);
  font-size: 11px;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s;
}

.ap-forgot:hover { color: var(--amber); }

/* Submit button */
.ap-submit {
  width: 100%;
  height: 52px;
  margin-top: 4px;
  background: var(--amber);
  color: #000;
  border: none;
  border-radius: var(--r);
  font-family: var(--ff-display);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.15em;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
}

.ap-submit::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%);
  transform: translateX(-100%);
  transition: transform 0.5s;
}

.ap-submit:hover::after { transform: translateX(100%); }

.ap-submit:hover {
  background: #fbbf24;
  transform: translateY(-1px);
  box-shadow: 0 10px 28px var(--amber-20);
}

.ap-submit:active { transform: translateY(0); }

.ap-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.ap-submit:disabled::after { display: none; }

.ap-arrow {
  font-size: 16px;
  transition: transform 0.2s;
}

.ap-submit:hover .ap-arrow { transform: translateX(5px); }

/* Footer */
.ap-foot {
  margin-top: 24px;
  text-align: center;
  font-family: var(--ff-mono);
  font-size: 11px;
  color: var(--text-muted);
}

.ap-link {
  color: var(--amber);
  font-weight: 700;
  text-decoration: none;
  transition: opacity 0.2s;
}

.ap-link:hover {
  opacity: 0.75;
  text-decoration: underline;
}

/* ═══════════════════════════════════════════════
   Animation
═══════════════════════════════════════════════ */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
