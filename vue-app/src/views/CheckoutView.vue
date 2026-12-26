<script setup>
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";
import { useAppointmentStore } from "../stores/appointment.js";
import CheckoutForm from "../components/CheckoutForm.vue";

const router = useRouter();
const appointmentStore = useAppointmentStore();
const { selectedSlot } = storeToRefs(appointmentStore);

function handleCreated(appointment) {
  appointmentStore.confirmAppointment(appointment);
  router.push({ name: "collection" });
}
</script>

<template>
  <section class="checkout">
    <h1 class="checkout__title">Подтверждение приёма</h1>
    <CheckoutForm :pending-slot="selectedSlot" @created="handleCreated" />
  </section>
</template>