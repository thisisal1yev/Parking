<template>
  <div class="ap dark">
    <div class="ap-grid-bg" />
    <div class="ap-glow-left" />
    <div class="ap-glow-right" />

    <div class="ap-layout">
      <!-- ── LEFT: Feature Panel ── -->
      <aside class="ap-brand">
        <div class="ap-brand-inner">
          <div class="ap-sector-tag">
            <span class="ap-blink-dot" />
            NEW OPERATOR REGISTRATION
          </div>

          <h2 class="ap-brand-name">JOIN THE<br />SYSTEM</h2>

          <p class="ap-brand-desc">
            Get full access to real-time monitoring, zone management, and advanced analytics for your parking infrastructure.
          </p>

          <div class="ap-rule" />

          <!-- Feature list -->
          <ul class="ap-features" aria-label="System features">
            <li v-for="feat in features" :key="feat.label" class="ap-feat">
              <span class="ap-feat-icon" aria-hidden="true">{{ feat.icon }}</span>
              <div>
                <div class="ap-feat-label">{{ feat.label }}</div>
                <div class="ap-feat-desc">{{ feat.desc }}</div>
              </div>
            </li>
          </ul>

          <div class="ap-rule" />

          <div class="ap-badge">FREE DURING BETA · NO CREDIT CARD</div>
        </div>
      </aside>

      <!-- ── RIGHT: Form Panel ── -->
      <main class="ap-form-side">
        <div class="ap-form-box">
          <span class="ap-corner ap-corner--tl" aria-hidden="true" />
          <span class="ap-corner ap-corner--tr" aria-hidden="true" />
          <span class="ap-corner ap-corner--bl" aria-hidden="true" />
          <span class="ap-corner ap-corner--br" aria-hidden="true" />

          <div class="ap-form-hd">
            <div class="ap-eyebrow">OPERATOR REGISTRATION</div>
            <h1 class="ap-h1">Create Account</h1>
            <p class="ap-hdesc">Fill in your details to request system access</p>
          </div>

          <UForm :state="state" @submit="onSubmit" class="ap-form">
            <UFormField name="name" label="FULL NAME" size="lg" class="ap-ff">
              <UInput
                v-model="state.name"
                type="text"
                placeholder="John Doe"
                size="lg"
                class="ap-input"
              >
                <template #leading>
                  <UIcon name="lucide-user" class="ap-icon" />
                </template>
              </UInput>
            </UFormField>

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

            <div class="ap-row-2">
              <UFormField name="password" label="PASSWORD" size="lg" class="ap-ff">
                <UInput
                  v-model="state.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="••••••••"
                  size="lg"
                  class="ap-input"
                >
                  <template #leading>
                    <UIcon name="lucide-lock" class="ap-icon" />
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

              <UFormField name="confirmPassword" label="CONFIRM" size="lg" class="ap-ff">
                <UInput
                  v-model="state.confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="••••••••"
                  size="lg"
                  class="ap-input"
                >
                  <template #leading>
                    <UIcon name="lucide-lock" class="ap-icon" />
                  </template>
                  <template #trailing>
                    <button
                      type="button"
                      class="ap-vis"
                      :aria-label="showConfirmPassword ? 'Hide' : 'Show'"
                      @click="showConfirmPassword = !showConfirmPassword"
                    >
                      <UIcon :name="showConfirmPassword ? 'lucide-eye-off' : 'lucide-eye'" />
                    </button>
                  </template>
                </UInput>
              </UFormField>
            </div>

            <UFormField name="terms" size="lg" class="ap-ff">
              <UCheckbox
                v-model="state.terms"
                label="I agree to the Terms of Service and Privacy Policy"
                class="ap-chk"
              />
            </UFormField>

            <button type="submit" class="ap-submit" :disabled="loading">
              <span>{{ loading ? 'REGISTERING...' : 'CREATE ACCOUNT' }}</span>
              <span v-if="!loading" class="ap-arrow" aria-hidden="true">→</span>
            </button>
          </UForm>

          <p class="ap-foot">
            Already have an account?
            <NuxtLink to="/auth/login" class="ap-link">Sign in</NuxtLink>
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

const features = [
  { icon: '◈', label: 'Real-time Monitoring', desc: 'Live occupancy across all zones and levels' },
  { icon: '◈', label: 'Multi-zone Management', desc: 'Control multiple parking areas from one view' },
  { icon: '◈', label: 'Advanced Analytics', desc: 'Revenue, usage patterns, and peak analysis' },
  { icon: '◈', label: '24/7 Access Control', desc: 'Secure entry management around the clock' },
]

const loading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const toast = useToast()

const state = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false,
})

async function onSubmit(event: any) {
  loading.value = true

  if (state.value.password !== state.value.confirmPassword) {
    toast.add({ title: 'Error', description: 'Passwords do not match.', color: 'error' })
    loading.value = false
    return
  }

  try {
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        name: event.data.name,
        email: event.data.email,
        password: event.data.password,
        terms: event.data.terms,
      },
    })
    toast.add({ title: 'Account Created', description: 'Welcome to the system.', color: 'success' })
    await navigateTo('/')
  }
  catch (error: any) {
    toast.add({
      title: 'Registration Failed',
      description: error.data?.message || 'Please try again.',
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
    linear-gradient(rgba(245, 154, 11, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(245, 154, 11, 0.02) 1px, transparent 1px);
  background-size: 52px 52px;
}

.ap-glow-left {
  position: fixed;
  top: 50%;
  left: -200px;
  width: 500px;
  height: 500px;
  transform: translateY(-50%);
  background: radial-gradient(circle, rgba(245, 154, 11, 0.04) 0%, transparent 65%);
  pointer-events: none;
  z-index: 0;
}

.ap-glow-right {
  position: fixed;
  bottom: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(36, 179, 106, 0.03) 0%, transparent 65%);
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

.ap-brand-inner {
  width: 100%;
  max-width: 300px;
  animation: fadeUp 0.8s ease both;
}

.ap-sector-tag {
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
  background: var(--amber);
  box-shadow: 0 0 8px var(--amber);
  animation: blink 1.8s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.15; }
}

.ap-brand-name {
  font-family: var(--ff-display);
  font-size: 46px;
  font-weight: 700;
  letter-spacing: 0.05em;
  line-height: 1.05;
  color: var(--text);
  margin: 0 0 16px;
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

/* Feature list */
.ap-features {
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ap-feat {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.ap-feat-icon {
  color: var(--amber);
  font-size: 14px;
  line-height: 1.3;
  flex-shrink: 0;
}

.ap-feat-label {
  font-family: var(--ff-display);
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

.ap-feat-desc {
  font-family: var(--ff-mono);
  font-size: 10px;
  color: var(--text-muted);
  line-height: 1.5;
}

.ap-badge {
  font-family: var(--ff-mono);
  font-size: 9px;
  letter-spacing: 0.18em;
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
  padding: 40px 44px;
}

.ap-form-box {
  width: 100%;
  max-width: 420px;
  position: relative;
  padding: 8px;
  animation: fadeUp 0.8s 0.12s ease both;
}

.ap-corner {
  position: absolute;
  width: 18px;
  height: 18px;
}

.ap-corner--tl { top: 0; left: 0; border-top: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.ap-corner--tr { top: 0; right: 0; border-top: 2px solid var(--amber); border-right: 2px solid var(--amber); }
.ap-corner--bl { bottom: 0; left: 0; border-bottom: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.ap-corner--br { bottom: 0; right: 0; border-bottom: 2px solid var(--amber); border-right: 2px solid var(--amber); }

.ap-form-hd { margin-bottom: 28px; }

.ap-eyebrow {
  font-family: var(--ff-mono);
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--amber);
  margin-bottom: 10px;
}

.ap-h1 {
  font-family: var(--ff-display);
  font-size: 36px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--text);
  margin: 0 0 6px;
  line-height: 1.05;
}

.ap-hdesc {
  font-family: var(--ff-mono);
  font-size: 11px;
  line-height: 1.7;
  color: var(--text-muted);
  margin: 0;
}

/* Form */
.ap-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ap-ff { display: flex; flex-direction: column; gap: 0; }

.ap-ff :deep(label) {
  font-family: var(--ff-mono) !important;
  font-size: 10px !important;
  font-weight: 400 !important;
  letter-spacing: 0.16em !important;
  color: var(--text-muted) !important;
  margin-bottom: 6px !important;
  display: block !important;
}

/* Side-by-side password fields */
.ap-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

/* Input overrides */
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
  box-shadow: 0 0 0 1px var(--amber), 0 0 18px var(--amber-10) !important;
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

/* Terms checkbox */
.ap-chk :deep(label) {
  font-family: var(--ff-mono) !important;
  font-size: 11px !important;
  color: var(--text-muted) !important;
  line-height: 1.5 !important;
}

/* Submit */
.ap-submit {
  width: 100%;
  height: 52px;
  margin-top: 2px;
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
  margin-top: 20px;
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

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
