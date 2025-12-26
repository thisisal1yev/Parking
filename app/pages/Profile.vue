<script setup lang="ts">
import type { FormSubmitEvent, TabsItem } from "@nuxt/ui";

interface Vehicle {
  id: number;
  plate: string;
  model: string;
  color?: string;
  isDefault?: boolean;
  region?: string;
}

const state = reactive({
  number: "",
  model: "",
  color: "",
});

const items = ref<TabsItem[]>([
  {
    label: "Cars",
    icon: "i-lucide-car",
    slot: "cars",
  },
  {
    label: "Discounts",
    icon: "i-lucide-gift",
    slot: "discounts",
  },
  {
    label: "Settings",
    icon: "i-lucide-settings",
    slot: "settings",
  },
]);

const mockVehicles: Vehicle[] = [
  {
    id: 1,
    plate: "01 A 123 BC",
    model: "Chevrolet Malibu",
    color: "Белый",
    isDefault: true,
    region: "Ташкент",
  },
  {
    id: 2,
    plate: "01 B 456 DE",
    model: "Kia K5",
    color: "Черный",
    isDefault: false,
    region: "Ташкент",
  },
];

async function onSubmit(event: FormSubmitEvent<{}>) {
  console.log(event.data);
}
</script>

<template>
  <div class="container w-full mx-auto px-4">
    <div class="py-6">
      <UTabs :items="items" class="w-full">
        <template #cars>
          <div class="space-y-4 flex items-center justify-between">
            <h2 class="text-2xl font-semibold">My cars</h2>

            <UModal title="Add a car" description="Enter your car details">
              <UButton variant="outline" size="lg" leading-icon="i-lucide-plus">
                Add car
              </UButton>

              <template #body>
                <UForm class="space-y-4" @submit="onSubmit">
                  <UFormField label="Number" name="number">
                    <UInput
                      v-model="state.number"
                      type="text"
                      placeholder="01 A123BC"
                      class="w-full"
                    />
                  </UFormField>

                  <UFormField label="Model" name="model">
                    <UInput
                      v-model="state.model"
                      type="text"
                      placeholder="Chevrolet Malibu"
                      class="w-full"
                    />
                  </UFormField>

                  <UFormField label="Color" name="color">
                    <UInput
                      v-model="state.color"
                      type="text"
                      placeholder="White"
                      class="w-full"
                    />
                  </UFormField>

                  <UButton type="submit" class="w-full">
                    <span class="mx-auto">Submit</span>
                  </UButton>
                </UForm>
              </template>
            </UModal>
          </div>

          <div class="mt-6 space-y-4">
            <VehiclesCard
              v-for="vehicle in mockVehicles"
              :key="vehicle.id"
              :vehicle="vehicle"
            />
          </div>
        </template>

        <template #discounts></template>
        <template #settings></template>
      </UTabs>
    </div>
  </div>
</template>
