<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 px-4 py-12">
    <UCard class="w-full max-w-md shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
      <template #header>
        <div class="text-center">
          <div class="flex justify-center mb-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
              <UIcon name="lucide-key" class="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            Forgot Password?
          </h1>
          <p class="text-gray-500 dark:text-gray-400 mt-2">
            No worries! We'll send you reset instructions
          </p>
        </div>
      </template>

      <UAlert
        v-if="success"
        color="success"
        variant="soft"
        title="Email sent!"
        description="Check your inbox for password reset instructions."
        class="mb-5"
      >
        <template #action>
          <UButton
            variant="link"
            color="success"
            @click="success = false"
          >
            Resend
          </UButton>
        </template>
      </UAlert>

      <UForm
        v-else
        :state="state"
        :validate-on="['blur', 'input']"
        @submit="onSubmit"
        class="space-y-5"
      >
        <UFormField
          label="Email"
          name="email"
          size="lg"
          :rules="[{ required: true, message: 'Email is required' }, { email: true, message: 'Invalid email' }]"
        >
          <UInput
            v-model="state.email"
            type="email"
            placeholder="you@example.com"
            size="lg"
            class="rounded-xl"
          >
            <template #leading>
              <UIcon name="lucide-mail" class="w-5 h-5 text-gray-400" />
            </template>
          </UInput>
        </UFormField>

        <UButton
          type="submit"
          color="success"
          size="lg"
          :loading="loading"
          class="w-full font-semibold shadow-lg shadow-green-500/30 rounded-xl"
        >
          Send Reset Link
        </UButton>
      </UForm>

      <template #footer>
        <p class="text-center text-sm text-gray-600 dark:text-gray-400">
          Remember your password?
          <NuxtLink
            to="/auth/login"
            class="font-semibold text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
          >
            Back to sign in
          </NuxtLink>
        </p>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const loading = ref(false)
const success = ref(false)
const toast = useToast()

const state = ref({
  email: '',
})

async function onSubmit(event: any) {
  loading.value = true
  try {
    await $fetch('/api/auth/forgot-password', {
      method: 'POST',
      body: {
        email: event.data.email,
      },
    })
    
    success.value = true
  } catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.data?.message || 'Failed to send reset link.',
      color: 'error',
    })
  } finally {
    loading.value = false
  }
}
</script>
