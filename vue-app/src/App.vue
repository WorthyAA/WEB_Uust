<script setup>
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";
import DoctorList from "./components/DoctorList.vue";
import doctors from "./data/doctors.js";
</script>

<template>
  <AppHeader />
  <main class="page__main">
    <DoctorList :doctors="doctors" />
  </main>
  <AppFooter />
</template>