<script lang="ts" setup>
const mode = ref<"map" | "list">("map");
const searchQuery = ref("");
const debouncedSearchQuery = useDebounce(searchQuery, 400);
const priceRange = ref<[number, number]>([0, 10000]);
const onlyAvailable = ref(false);
const selectItems = ref(["All", "With Charging", "Without Charging"]);
const selectValue = ref("All");

const onPriceCommit = (value: [number, number]) => {
  priceRange.value = value;
};

const mockParkings = [
  {
    id: 1,
    name: "TATU Fergana Branch",
    address: "Mustaqillik Street, Fergana",
    lat: 40.3896,
    lng: 71.783,
    totalSpots: 120,
    availableSpots: 35,
    pricePerHour: 4000,
    hasCharging: true,
  },
  {
    id: 2,
    name: "Fergana Polytechnic Institute",
    address: "Alisher Navoi Avenue, Fergana",
    lat: 40.3858,
    lng: 71.7849,
    totalSpots: 180,
    availableSpots: 0,
    pricePerHour: 3500,
    hasCharging: false,
  },
  {
    id: 3,
    name: "Central Business Center Fergana",
    address: "Sayilgoh Street, Fergana",
    lat: 40.3869,
    lng: 71.7892,
    totalSpots: 90,
    availableSpots: 42,
    pricePerHour: 5000,
    hasCharging: true,
  },
  {
    id: 4,
    name: "Fergana City Mall",
    address: "Yangi Hayot Street, Fergana",
    lat: 40.3921,
    lng: 71.7754,
    totalSpots: 150,
    availableSpots: 18,
    pricePerHour: 3000,
    hasCharging: false,
  },
  {
    id: 5,
    name: "International Hotel Fergana",
    address: "University Street, Fergana",
    lat: 40.3883,
    lng: 71.7816,
    totalSpots: 70,
    availableSpots: 27,
    pricePerHour: 6500,
    hasCharging: true,
  },
];

const filteredParkings = computed(() => {
  return mockParkings.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(debouncedSearchQuery.value.toLowerCase()) ||
      p.address
        .toLowerCase()
        .includes(debouncedSearchQuery.value.toLowerCase());

    const matchesPrice =
      p.pricePerHour >= priceRange.value[0] &&
      p.pricePerHour <= priceRange.value[1];

    let matchesCharging = true;
    if (selectValue.value === "With Charging") {
      matchesCharging = p.hasCharging === true;
    } else if (selectValue.value === "Without Charging") {
      matchesCharging = p.hasCharging === false;
    }

    const matchesAvailable = !onlyAvailable.value || p.availableSpots > 0;

    return matchesSearch && matchesPrice && matchesCharging && matchesAvailable;
  });
});

const direction = ref<"right" | "bottom">("right");

onMounted(() => {
  const update = () => {
    direction.value = window.innerWidth < 768 ? "bottom" : "right";
  };

  update();
  window.addEventListener("resize", update);
});
</script>

<template>
  <div class="border-b border-gray-200 dark:border-gray-700 py-6">
    <div
      class="container mx-auto w-full flex items-center justify-center gap-x-4"
    >
      <UInput
        v-model="searchQuery"
        placeholder="Search for parking spots..."
        variant="soft"
        icon="i-lucide-search"
        class="w-full mb-4 md:mb-0"
        size="lg"
        autofocus
      />

      <UDrawer :direction :handle="false" :draggable="false" portal="body">
        <UButton
          label="Filters"
          color="neutral"
          variant="soft"
          size="lg"
          leading-icon="i-lucide-sliders-horizontal"
        />

        <template #header>
          <h4 class="text-2xl font-bold mb-2">Filters</h4>
          <p class="text-slate-500">This panel can change filters</p>
        </template>

        <template #body>
          <div class="space-y-4 w-md">
            <USelect
              v-model="selectValue"
              size="lg"
              :items="selectItems"
              class="w-40"
            />

            <UCheckbox
              v-model="onlyAvailable"
              size="xl"
              label="Spot available"
            />

            <div class="space-y-2">
              <h4>Price</h4>

              <USlider
                v-model="priceRange"
                @update="onPriceCommit"
                :min="0"
                :max="10000"
                :step="10"
              />

              <div class="flex justify-between text-sm font-medium mt-1">
                <span>{{ priceRange[0].toLocaleString() }}</span>
                <span>{{ priceRange[1].toLocaleString() }}</span>
              </div>
            </div>
          </div>
        </template>
      </UDrawer>

      <USwitch
        @change="() => (mode === 'map' ? (mode = 'list') : (mode = 'map'))"
        label="List"
        color="info"
        size="xl"
      />
    </div>
  </div>

  <div v-if="mode === 'map'" class="pt-2">map view</div>

  <div
    v-else-if="mode === 'list'"
    class="container mx-auto px-4 w-full pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
  >
    <ParkingCard
      v-if="filteredParkings.length"
      v-for="parking in filteredParkings"
      :parking
    />

    <p v-else class="font-medium text-xl">Parkings not found</p>
  </div>

  <div v-else class="container mx-auto px-4 w-full py-4 text-center">
    <h3 class="text-2xl font-bold text-primary">Unknown mode</h3>
    <p class="text-lg text-secondary font-medium">Please refresh page</p>
  </div>
</template>
