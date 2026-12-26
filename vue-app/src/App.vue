<script setup>
import { ref, computed, watch, onMounted } from "vue";
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
import FilterBar from "./components/FilterBar.vue";
import DoctorList from "./components/DoctorList.vue";
import AppointmentList from "./components/AppointmentList.vue";
import BaseModal from "./components/BaseModal.vue";
import CheckoutForm from "./components/CheckoutForm.vue";
import doctorsData from "./data/doctors.js";

const STORAGE_KEY = "medzapisAppointmentsLab8";

const doctors = ref(doctorsData);
const appointments = ref([]);
const filters = ref({
  query: "",
  specialty: "all",
  onlyWithSlots: false,
  sortBy: "experience-desc"
});
const pendingSlot = ref(null);
const modalOpen = ref(false);
const showAppointments = ref(false);

const specialties = computed(() => [...new Set(doctors.value.map((doctor) => doctor.specialty))]);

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

const upcomingCount = computed(() => appointments.value.length);
const totalCost = computed(() => appointments.value.reduce((sum, item) => sum + item.price, 0));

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
  pendingSlot.value = payload;
  modalOpen.value = true;
}

function handleAppointmentCreated(appointment) {
  appointments.value.push(appointment);
  modalOpen.value = false;
  pendingSlot.value = null;
}

function handleCancelAppointment(id) {
  appointments.value = appointments.value.filter((item) => item.id !== id);
}

onMounted(() => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    appointments.value = JSON.parse(raw);
  }
});

watch(appointments, (value) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}, { deep: true });
</script>

<template>
  <AppHeader
    :appointments-count="upcomingCount"
    @toggle-appointments="showAppointments = !showAppointments"
  />
  <main class="page__main">
    <section v-if="showAppointments" class="appointments">
      <h2 class="appointments__title">Мои записи</h2>
      <p class="appointments__total">
        Предстоящих приёмов: {{ upcomingCount }}. Суммарная стоимость: {{ totalCost }} руб.
      </p>
      <AppointmentList
        :appointments="appointments"
        @cancel-appointment="handleCancelAppointment"
      />
    </section>
    <FilterBar
      :model-value="filters"
      :specialties="specialties"
      @update:model-value="onFiltersUpdate"
    />
    <DoctorList
      :doctors="filteredDoctors"
      @select-slot="handleSelectSlot"
      @reset-filters="resetFilters"
    />
  </main>
  <BaseModal :open="modalOpen" @close="modalOpen = false">
    <template #header>Подтверждение приёма</template>
    <template #default>
      <CheckoutForm :pending-slot="pendingSlot" @created="handleAppointmentCreated" />
    </template>
    <template #footer>
      <button class="button" type="button" @click="modalOpen = false">Закрыть</button>
    </template>
  </BaseModal>
  <AppFooter />
</template>

<style lang="scss" scoped>
@use "./assets/scss/variables" as *;

.appointments {
  display: grid;
  gap: $space-m;

  &__title {
    font-size: 24px;
  }

  &__total {
    color: $color-muted;
  }
}
</style>