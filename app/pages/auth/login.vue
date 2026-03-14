<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 px-4 py-12">
    <UCard class="w-full max-w-md shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
      <template #header>
        <div class="text-center">
          <div class="flex justify-center mb-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
              <UIcon name="lucide-car" class="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome Back
          </h1>
          <p class="text-gray-500 dark:text-gray-400 mt-2">
            Sign in to your parking account
          </p>
        </div>
      </template>

      <UForm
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

        <UFormField
          label="Password"
          name="password"
          size="lg"
          :rules="[{ required: true, message: 'Password is required' }, { minLength: 6, message: 'Password must be at least 6 characters' }]"
        >
          <UInput
            v-model="state.password"
            :type="showPassword ? 'text' : 'password'"
            placeholder="••••••••"
            size="lg"
            class="rounded-xl"
          >
            <template #leading>
              <UIcon name="lucide-lock" class="w-5 h-5 text-gray-400" />
            </template>
            <template #trailing>
              <UButton
                v-if="!showPassword"
                variant="ghost"
                size="sm"
                icon="lucide-eye"
                color="neutral"
                @click="showPassword = !showPassword"
              />
              <UButton
                v-else
                variant="ghost"
                size="sm"
                icon="lucide-eye-off"
                color="neutral"
                @click="showPassword = !showPassword"
              />
            </template>
          </UInput>
        </UFormField>

        <div class="flex items-center justify-between">
          <UCheckbox
            v-model="state.remember"
            label="Remember me"
            color="success"
            size="lg"
          />
          <NuxtLink
            to="/auth/forgot-password"
            class="text-sm font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
          >
            Forgot password?
          </NuxtLink>
        </div>

        <UButton
          type="submit"
          color="success"
          size="lg"
          :loading="loading"
          class="w-full font-semibold shadow-lg shadow-green-500/30 rounded-xl"
        >
          Sign In
        </UButton>
      </UForm>

      <template #footer>
        <div class="space-y-4">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200 dark:border-gray-700" />
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="bg-white dark:bg-gray-800 px-4 text-gray-500">Or continue with</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <UButton
              variant="outline"
              size="lg"
              class="w-full rounded-xl"
            >
              <template #leading>
                <UIcon name="lucide-github" class="w-5 h-5" />
              </template>
              GitHub
            </UButton>
            <UButton
              variant="outline"
              size="lg"
              class="w-full rounded-xl"
            >
              <template #leading>
                <UIcon name="lucide-gmail" class="w-5 h-5" />
              </template>
              Google
            </UButton>
          </div>

          <p class="text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?
            <NuxtLink
              to="/auth/register"
              class="font-semibold text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
            >
              Sign up
            </NuxtLink>
          </p>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const loading = ref(false)
const showPassword = ref(false)
const toast = useToast()

const state = ref({
  email: '',
  password: '',
  remember: false,
})

async function onSubmit(event: any) {
  loading.value = true
  try {
    const { user } = await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        email: event.data.email,
        password: event.data.password,
      },
    })

    toast.add({
      title: 'Success',
      description: 'Welcome back!',
      color: 'success',
    })

    await navigateTo('/')
  } catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.data?.message || 'Login failed. Please try again.',
      color: 'error',
    })
  } finally {
    loading.value = false
  }
}
</script>
