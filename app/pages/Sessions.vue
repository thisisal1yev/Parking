<script lang="ts" setup>
import type { TabsItem } from "@nuxt/ui";

const items = ref<TabsItem[]>([
  {
    label: "Active Sessions",
    icon: "i-lucide-clock",
    slot: "active-sessions",
  },
  {
    label: "History",
    icon: "i-lucide-history",
    slot: "history",
  },
]);

interface ParkingSession {
  id: number;
  parkingName: string;
  parkingAddress: string;
  spotNumber: string;
  vehiclePlate: string;
  startTime: Date;
  pricePerHour: number;
  discountPercent?: number;
}

const mockActiveSessions: ParkingSession[] = [
  {
    id: 1,
    parkingName: "TATU Fergana Branch",
    parkingAddress: "Mustaqillik Street, Fergana",
    spotNumber: "A-42",
    vehiclePlate: "01 A 123 BC",
    startTime: new Date(Date.now() - 45 * 60 * 1000),
    pricePerHour: 5000,
    discountPercent: 15,
  },
];

interface HistorySession {
  id: number;
  parkingName: string;
  date: Date;
  duration: string;
  totalCost: number;
  vehiclePlate: string;
}

const mockHistory: HistorySession[] = [
  {
    id: 1,
    parkingName: "ТЦ Samarqand Darvoza",
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
    duration: "2ч 15м",
    totalCost: 9000,
    vehiclePlate: "01 A 123 BC",
  },
  {
    id: 2,
    parkingName: "Бизнес-центр Пойтахт",
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    duration: "4ч 30м",
    totalCost: 27000,
    vehiclePlate: "01 B 456 DE",
  },
  {
    id: 3,
    parkingName: "ТЦ Mega Planet",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    duration: "1ч 45м",
    totalCost: 8750,
    vehiclePlate: "01 A 123 BC",
  },
];

function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString(undefined, options);
}
</script>

<template>
  <div class="container w-full mx-auto px-4">
    <div class="mb-6 mt-3">
      <h1 class="text-2xl font-bold mb-2">My sessions</h1>

      <p class="text-slate-400">
        Manage your active and past parking sessions here
      </p>
    </div>

    <UTabs :items="items" class="w-full">
      <template #active-sessions>
        <SessionCard
          v-for="session in mockActiveSessions"
          :key="session.id"
          :session="session"
          @onEndSession="(id: string) => {
          console.log('End session with id:', id);
        }"
          @onNavigate="(id: string) => {
          console.log('Navigate to session with id:', id);
        }"
        />
      </template>

      <template #history>
        <h3 class="text-lg flex items-center gap-2">
          <Icon name="i-lucide-calendar" class="inline-block mr-1" size="24" />

          <span class="font-semibold text-xl">Past Sessions</span>
        </h3>

        <div v-for="session in mockHistory" class="mt-4 space-y-4">
          <div
            key="{session.id}"
            class="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover-elevate transition-all"
            :data-testid="`history-${session.id}`"
          >
            <div class="flex items-center gap-4">
              <div
                class="h-10 w-10 rounded-lg bg-muted flex items-center justify-center"
              >
                <Icon
                  name="i-lucide-car"
                  class="h-5 w-5 text-muted-foreground"
                />
              </div>
              <div>
                <p class="font-medium">{{ session.parkingName }}</p>
                <div
                  class="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span>{{ formatDate(session.date) }}</span>
                  <span class="text-muted">•</span>
                  <span>{{ session.duration }}</span>
                  <span class="text-muted">•</span>
                  <span class="font-mono">{{ session.vehiclePlate }}</span>
                </div>
              </div>
            </div>
            <div class="text-right">
              <p class="font-bold">
                {{ session.totalCost.toLocaleString() }} сум
              </p>
              <UBadge variant="outline" class="text-xs">Оплачено</UBadge>
            </div>
          </div>
        </div>
      </template>
    </UTabs>
  </div>
</template>
