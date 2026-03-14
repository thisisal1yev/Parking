<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800 px-4 py-12">
    <UCard class="w-full max-w-md shadow-2xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
      <template #header>
        <div class="text-center">
          <div class="flex justify-center mb-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
              <UIcon name="lucide-user-plus" class="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            Create Account
          </h1>
          <p class="text-gray-500 dark:text-gray-400 mt-2">
            Sign up to get started with parking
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
          label="Full Name"
          name="name"
          size="lg"
          :rules="[{ required: true, message: 'Name is required' }, { minLength: 2, message: 'Name must be at least 2 characters' }]"
        >
          <UInput
            v-model="state.name"
            type="text"
            placeholder="John Doe"
            size="lg"
            class="rounded-xl"
          >
            <template #leading>
              <UIcon name="lucide-user" class="w-5 h-5 text-gray-400" />
            </template>
          </UInput>
        </UFormField>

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

        <UFormField
          label="Confirm Password"
          name="confirmPassword"
          size="lg"
          :rules="[{ required: true, message: 'Please confirm your password' }, { minLength: 6, message: 'Password must be at least 6 characters' }]"
        >
          <UInput
            v-model="state.confirmPassword"
            :type="showConfirmPassword ? 'text' : 'password'"
            placeholder="••••••••"
            size="lg"
            class="rounded-xl"
          >
            <template #leading>
              <UIcon name="lucide-lock" class="w-5 h-5 text-gray-400" />
            </template>
            <template #trailing>
              <UButton
                v-if="!showConfirmPassword"
                variant="ghost"
                size="sm"
                icon="lucide-eye"
                color="neutral"
                @click="showConfirmPassword = !showConfirmPassword"
              />
              <UButton
                v-else
                variant="ghost"
                size="sm"
                icon="lucide-eye-off"
                color="neutral"
                @click="showConfirmPassword = !showConfirmPassword"
              />
            </template>
          </UInput>
        </UFormField>

        <UFormField
          name="terms"
          size="lg"
          :rules="[{ required: true, message: 'You must accept the terms' }]"
        >
          <UCheckbox
            v-model="state.terms"
            label="I agree to the Terms of Service and Privacy Policy"
            color="success"
            size="lg"
          />
        </UFormField>

        <UButton
          type="submit"
          color="success"
          size="lg"
          :loading="loading"
          class="w-full font-semibold shadow-lg shadow-green-500/30 rounded-xl"
        >
          Create Account
        </UButton>
      </UForm>

      <template #footer>
        <div class="space-y-4">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200 dark:border-gray-700" />
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="bg-white dark:bg-gray-800 px-4 text-gray-500">Or sign up with</span>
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
            Already have an account?
            <NuxtLink
              to="/auth/login"
              class="font-semibold text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
            >
              Sign in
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
    toast.add({
      title: 'Error',
      description: 'Passwords do not match',
      color: 'error',
    })
    loading.value = false
    return
  }
  
  try {
    const { user } = await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        name: event.data.name,
        email: event.data.email,
        password: event.data.password,
        terms: event.data.terms,
      },
    })

    toast.add({
      title: 'Success',
      description: 'Account created successfully!',
      color: 'success',
    })

    await navigateTo('/')
  } catch (error: any) {
    toast.add({
      title: 'Error',
      description: error.data?.message || 'Registration failed. Please try again.',
      color: 'error',
    })
  } finally {
    loading.value = false
  }
}
</script>
