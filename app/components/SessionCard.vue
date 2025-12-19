<script lang="ts" setup>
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

interface SessionCardProps {
  session: ParkingSession;
  onEndSession?: (id: string) => void;
  onNavigate?: (id: string) => void;
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

defineProps<SessionCardProps>();
</script>

<template>
  <UCard>
    <div class="p-4">
      <h2 class="text-xl font-semibold mb-2">{{ session.parkingName }}</h2>
      <p class="text-gray-600 mb-1">{{ session.parkingAddress }}</p>
      <p class="text-gray-600 mb-1">Spot: {{ session.spotNumber }}</p>
      <p class="text-gray-600 mb-1">Vehicle: {{ session.vehiclePlate }}</p>
      <p class="text-gray-600 mb-1">
        Started at: {{ session.startTime.toLocaleString() }}
      </p>
      <p class="text-gray-600 mb-4">
        Duration:
        {{
          formatDuration(
            Math.floor(
              (Date.now() - new Date(session.startTime).getTime()) / 1000
            )
          )
        }}
      </p>

      <div class="flex space-x-2"></div>

      <UButton
        label="Navigate"
        color="primary"
        @click="onNavigate && onNavigate(session.id.toString())"
      >
      </UButton>
    </div>
  </UCard>
</template>
