<script setup>
import { storeToRefs } from "pinia";
import { useAppointmentStore } from "../stores/appointment.js";
import AppointmentList from "../components/AppointmentList.vue";

const appointmentStore = useAppointmentStore();
const { appointments, upcomingCount, totalCost } = storeToRefs(appointmentStore);
</script>

<template>
  <section class="appointments">
    <h1 class="appointments__title">Мои записи</h1>
    <p class="appointments__total">
      Предстоящих приёмов: {{ upcomingCount }}. Суммарная стоимость: {{ totalCost }} руб.
    </p>
    <AppointmentList :appointments="appointments" @cancel-appointment="appointmentStore.cancelAppointment" />
    <p v-if="appointments.length > 0" class="appointments__actions">
      <RouterLink class="button button_primary" :to="{ name: 'checkout' }">Оформить новую запись</RouterLink>
    </p>
  </section>
</template>