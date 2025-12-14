<script lang="ts" setup>
import type { DropdownMenuItem } from "@nuxt/ui";

const navItems = [
  { title: "Map", to: "/", icon: "lucide:map" },
  { title: "Sessions", to: "/", icon: "lucide:clock" },
  { title: "Profile", to: "/", icon: "lucide:circle-user" },
];

const items: DropdownMenuItem[][] = [
  [
    {
      label: "Profile",
      icon: "i-lucide-circle-user",
    },
  ],
  [
    {
      label: "Copy",
      icon: "i-lucide-",
    },
    {
      label: "Logout",
      color: "error",
      icon: "i-lucide-log-out",
    },
  ],
];

</script>

<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink to="/" class="flex items-center space-x-2">
          <Icon
            name="mdi:car-multiple"
            class="w-6 h-6 text-primary"
            size="24"
          />

          <span class="text-xl font-bold">Parking</span>
        </NuxtLink>
      </template>

      <nav class="space-x-5">
        <UButton
          v-for="item in navItems"
          to="/"
          variant="ghost"
          color="neutral"
        >
          <Icon :name="item.icon" class="w-6 h-6 mr-1" size="24" />

          <span>{{ item.title }}</span>
        </UButton>
      </nav>

      <template #right>
        <UColorModeButton as="button" class="mr-1.5" />

        <ClientOnly>
          <UDropdownMenu
            :items="items"
            :content="{ align: 'start' }"
            :ui="{ content: 'w-48' }"
          >
            <UAvatar src="https://github.com/benjamincanac.png" size="lg" />
          </UDropdownMenu>
        </ClientOnly>
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>
  </UApp>
</template>
