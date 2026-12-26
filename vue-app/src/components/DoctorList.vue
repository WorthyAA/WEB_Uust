<script setup>
import DoctorCard from "./DoctorCard.vue";

defineProps({
  doctors: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(["select-slot", "reset-filters"]);
</script>

<template>
  <section class="catalog">
    <h1 class="catalog__title">Каталог врачей</h1>
    <div v-if="doctors.length > 0" class="catalog__grid">
      <DoctorCard
        v-for="doctor in doctors"
        :key="doctor.id"
        :doctor="doctor"
        @select-slot="emit('select-slot', $event)"
      />
    </div>
    <section v-else class="not-found">
      <p class="not-found__text">По вашему запросу ничего не найдено.</p>
      <button class="button button_primary" type="button" @click="emit('reset-filters')">
        Сбросить фильтры
      </button>
    </section>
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
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $space-m;
  }
}
</style>