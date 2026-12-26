<script setup>
import { computed, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useCatalogStore } from "../stores/catalog.js";
import DoctorCard from "../components/DoctorCard.vue";

const catalogStore = useCatalogStore();
const { doctors, isLoading, error } = storeToRefs(catalogStore);

const popularDoctors = computed(() => [...doctors.value].sort((a, b) => b.rating - a.rating).slice(0, 3));

onMounted(() => {
  catalogStore.loadDoctors();
});
</script>

<template>
  <section class="hero">
    <h1 class="hero__title">Платформа записи к врачам «МедЗапись»</h1>
    <p class="hero__text">
      «МедЗапись» помогает пациенту выбрать специалиста, изучить историю посещений
      и оформить запись в удобный филиал клиники.
    </p>
    <p class="hero__actions">
      <RouterLink class="button button_primary" :to="{ name: 'catalog' }">Перейти в каталог</RouterLink>
    </p>
  </section>
  <section class="home-popular">
    <h2 class="home-popular__title">Популярные специалисты</h2>
    <p v-if="isLoading" class="page-status">Загружаем данные…</p>
    <p v-else-if="error" class="page-status page-status_error">{{ error }}</p>
    <div v-else class="home-popular__grid">
      <DoctorCard v-for="doctor in popularDoctors" :key="doctor.id" :doctor="doctor" />
    </div>
  </section>
</template>