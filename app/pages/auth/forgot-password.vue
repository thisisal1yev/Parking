<template>
  <div class="ap dark">
    <div class="ap-grid-bg" />
    <div class="ap-glow" />

    <div class="ap-center">
      <div class="ap-card">
        <span class="ap-corner ap-corner--tl" aria-hidden="true" />
        <span class="ap-corner ap-corner--tr" aria-hidden="true" />
        <span class="ap-corner ap-corner--bl" aria-hidden="true" />
        <span class="ap-corner ap-corner--br" aria-hidden="true" />

        <!-- ── Success State ── -->
        <Transition name="ap-fade" mode="out-in">
          <div v-if="success" class="ap-success" key="success">
            <div class="ap-envelope" aria-hidden="true">
              <div class="ap-env-body">
                <div class="ap-env-flap" />
                <div class="ap-env-line" />
                <div class="ap-env-line ap-env-line--short" />
              </div>
            </div>
            <div class="ap-eyebrow">TRANSMISSION SENT</div>
            <h1 class="ap-h1">Check Your Inbox</h1>
            <p class="ap-desc">
              Reset instructions have been dispatched to<br />
              <strong class="ap-email-sent">{{ sentEmail }}</strong>
            </p>
            <div class="ap-rule" />
            <div class="ap-success-actions">
              <button class="ap-resend" @click="resend">
                Resend email
              </button>
              <NuxtLink to="/auth/login" class="ap-back-link">← Back to sign in</NuxtLink>
            </div>
          </div>

          <!-- ── Form State ── -->
          <div v-else key="form">
            <div class="ap-header">
              <div class="ap-psign" aria-hidden="true">?</div>
              <div class="ap-eyebrow">ACCOUNT RECOVERY</div>
              <h1 class="ap-h1">Forgot Password?</h1>
              <p class="ap-desc">
                Enter your email and we'll send reset instructions to your inbox.
              </p>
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

              <button type="submit" class="ap-submit" :disabled="loading">
                <span>{{ loading ? 'SENDING...' : 'SEND RESET LINK' }}</span>
                <span v-if="!loading" class="ap-arrow" aria-hidden="true">→</span>
              </button>
            </UForm>

            <p class="ap-foot">
              <NuxtLink to="/auth/login" class="ap-link">← Back to sign in</NuxtLink>
            </p>
          </div>
        </Transition>
      </div>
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
const success = ref(false)
const sentEmail = ref('')
const toast = useToast()

const state = ref({ email: '' })

async function onSubmit(event: any) {
  loading.value = true
  try {
    await $fetch('/api/auth/forgot-password', {
      method: 'POST',
      body: { email: event.data.email },
    })
    sentEmail.value = event.data.email
    success.value = true
  }
  catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.data?.message || 'Failed to send reset link.',
      color: 'error',
    })
  }
  finally {
    loading.value = false
  }
}

function resend() {
  success.value = false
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
  display: flex;
  align-items: center;
  justify-content: center;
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

.ap-glow {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(245, 154, 11, 0.05) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}

/* ═══════════════════════════════════════════════
   Center container
═══════════════════════════════════════════════ */
.ap-center {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  min-height: 100vh;
}

/* ═══════════════════════════════════════════════
   Card
═══════════════════════════════════════════════ */
.ap-card {
  width: 100%;
  max-width: 420px;
  position: relative;
  padding: 8px;
  animation: fadeUp 0.7s ease both;
}

.ap-corner {
  position: absolute;
  width: 20px;
  height: 20px;
  z-index: 1;
}

.ap-corner--tl { top: 0; left: 0; border-top: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.ap-corner--tr { top: 0; right: 0; border-top: 2px solid var(--amber); border-right: 2px solid var(--amber); }
.ap-corner--bl { bottom: 0; left: 0; border-bottom: 2px solid var(--amber); border-left: 2px solid var(--amber); }
.ap-corner--br { bottom: 0; right: 0; border-bottom: 2px solid var(--amber); border-right: 2px solid var(--amber); }

/* ═══════════════════════════════════════════════
   Form State
═══════════════════════════════════════════════ */
.ap-header { margin-bottom: 32px; }

.ap-psign {
  font-family: var(--ff-display);
  font-size: 80px;
  font-weight: 700;
  color: var(--amber);
  line-height: 0.9;
  text-shadow: 0 0 40px var(--amber-40), 0 0 80px var(--amber-20);
  margin-bottom: 20px;
  display: block;
  letter-spacing: -2px;
}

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
  margin: 0 0 10px;
  line-height: 1.05;
}

.ap-desc {
  font-family: var(--ff-mono);
  font-size: 11px;
  line-height: 1.9;
  color: var(--text-muted);
  margin: 0;
}

.ap-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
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

.ap-submit {
  width: 100%;
  height: 52px;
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

.ap-foot {
  margin-top: 24px;
  text-align: center;
  font-family: var(--ff-mono);
  font-size: 11px;
}

.ap-link {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s;
}

.ap-link:hover { color: var(--amber); }

/* ═══════════════════════════════════════════════
   Success State
═══════════════════════════════════════════════ */
.ap-success {
  text-align: center;
  padding: 12px 0;
}

/* CSS envelope illustration */
.ap-envelope {
  width: 72px;
  height: 52px;
  margin: 0 auto 28px;
  position: relative;
}

.ap-env-body {
  width: 72px;
  height: 52px;
  border: 2px solid var(--amber);
  border-radius: 3px;
  position: relative;
  background: var(--surface-el);
  overflow: hidden;
  animation: envPop 0.6s 0.2s ease both;
}

@keyframes envPop {
  from { transform: scale(0.7) translateY(10px); opacity: 0; }
  to   { transform: scale(1) translateY(0); opacity: 1; }
}

.ap-env-flap {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 28px;
  border-bottom: 1px dashed rgba(245, 154, 11, 0.25);
  background: linear-gradient(160deg, var(--amber-10) 0%, transparent 60%);
}

.ap-env-flap::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    135deg,
    transparent 50%,
    rgba(245, 154, 11, 0.08) 50%
  );
}

.ap-env-flap::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    225deg,
    transparent 50%,
    rgba(245, 154, 11, 0.08) 50%
  );
}

.ap-env-line {
  position: absolute;
  bottom: 14px;
  left: 12px;
  right: 12px;
  height: 1px;
  background: rgba(245, 154, 11, 0.3);
  border-radius: 1px;
}

.ap-env-line--short {
  bottom: 8px;
  left: 20px;
  right: 20px;
  opacity: 0.5;
}

.ap-success .ap-eyebrow { margin-bottom: 10px; }

.ap-success .ap-h1 { margin-bottom: 12px; }

.ap-success .ap-desc {
  text-align: center;
  margin-bottom: 24px;
}

.ap-email-sent {
  color: var(--amber);
  font-weight: 400;
  font-family: var(--ff-mono);
  font-size: 11px;
  word-break: break-all;
}

.ap-rule {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--amber-40), transparent);
  margin-bottom: 20px;
}

.ap-success-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

.ap-resend {
  background: none;
  border: 1px solid var(--border-hi);
  border-radius: var(--r);
  padding: 8px 16px;
  font-family: var(--ff-mono);
  font-size: 11px;
  color: var(--text-muted);
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.ap-resend:hover {
  border-color: var(--amber);
  color: var(--amber);
}

.ap-back-link {
  font-family: var(--ff-mono);
  font-size: 11px;
  color: var(--amber);
  text-decoration: none;
  font-weight: 700;
  transition: opacity 0.2s;
}

.ap-back-link:hover { opacity: 0.75; }

/* ═══════════════════════════════════════════════
   Transitions
═══════════════════════════════════════════════ */
.ap-fade-enter-active,
.ap-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.ap-fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.ap-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
