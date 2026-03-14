<script setup lang="ts">
definePageMeta({
  layout: 'landing',
})
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-900 dark:to-gray-800">
    <div class="text-center">
      <h1 class="text-5xl font-bold text-gray-900 dark:text-white mb-4">
        Parking Management System
      </h1>
      <p class="text-xl text-gray-600 dark:text-gray-300 mb-8">
        Find and reserve parking spots easily
      </p>
      <div class="flex gap-4 justify-center">
        <NuxtLink to="/auth/login">
          <UButton color="success" size="lg" class="rounded-xl">
            Sign In
          </UButton>
        </NuxtLink>
        <NuxtLink to="/auth/register">
          <UButton variant="outline" size="lg" class="rounded-xl">
            Sign Up
          </UButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>