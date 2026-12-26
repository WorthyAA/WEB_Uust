<script setup>
import { ref, computed, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";
import { useCatalogStore } from "../stores/catalog.js";
import { useAppointmentStore } from "../stores/appointment.js";
import FilterBar from "../components/FilterBar.vue";
import DoctorList from "../components/DoctorList.vue";

const router = useRouter();
const catalogStore = useCatalogStore();
const appointmentStore = useAppointmentStore();
const { doctors, isLoading, error } = storeToRefs(catalogStore);

const filters = ref({
  query: "",
  specialty: "all",
  onlyWithSlots: false,
  sortBy: "experience-desc"
});

const filteredDoctors = computed(() => {
  const query = filters.value.query.trim().toLowerCase();
  const found = doctors.value.filter((doctor) => {
    const matchesQuery = doctor.fullName.toLowerCase().includes(query);
    const matchesSpecialty = filters.value.specialty === "all" || doctor.specialty === filters.value.specialty;
    const matchesSlots = !filters.value.onlyWithSlots || doctor.availableSlots.length > 0;
    return matchesQuery && matchesSpecialty && matchesSlots;
  });
  if (filters.value.sortBy === "price-asc") {
    return [...found].sort((a, b) => a.consultationPrice - b.consultationPrice);
  }
  if (filters.value.sortBy === "price-desc") {
    return [...found].sort((a, b) => b.consultationPrice - a.consultationPrice);
  }
  if (filters.value.sortBy === "experience-asc") {
    return [...found].sort((a, b) => a.experienceYears - b.experienceYears);
  }
  return [...found].sort((a, b) => b.experienceYears - a.experienceYears);
});

onMounted(() => {
  catalogStore.loadDoctors();
});

function onFiltersUpdate(value) {
  filters.value = value;
}

function resetFilters() {
  filters.value = {
    query: "",
    specialty: "all",
    onlyWithSlots: false,
    sortBy: "experience-desc"
  };
}

function handleSelectSlot(payload) {
  appointmentStore.selectSlot(payload);
  router.push({ name: "checkout" });
}
</script>

<template>
  <FilterBar
    :model-value="filters"
    :specialties="catalogStore.specialties"
    @update:model-value="onFiltersUpdate"
  />
  <p v-if="isLoading" class="page-status">Загружаем каталог…</p>
  <p v-else-if="error" class="page-status page-status_error">{{ error }}</p>
  <DoctorList
    v-else
    :doctors="filteredDoctors"
    @select-slot="handleSelectSlot"
    @reset-filters="resetFilters"
  />
</template>