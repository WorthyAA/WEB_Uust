<script setup>
import DoctorCard from "./DoctorCard.vue";

defineProps({
  doctors: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <section class="catalog">
    <h1 class="catalog__title">Каталог врачей</h1>
    <div class="catalog__grid">
      <DoctorCard
        v-for="doctor in doctors"
        :key="doctor.id"
        :full-name="doctor.fullName"
        :specialty="doctor.specialty"
        :experience-years="doctor.experienceYears"
        :consultation-price="doctor.consultationPrice"
        :rating="doctor.rating"
        :degree="doctor.degree"
        :has-online="doctor.hasOnline"
        :image-url="doctor.imageUrl"
        :available-slots="doctor.availableSlots"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.catalog {
  display: grid;
  gap: $space-m;

  &__title {
    font-size: 28px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: $space-m;
  }
}
</style>