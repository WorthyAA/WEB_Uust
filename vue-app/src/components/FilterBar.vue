<script setup>
import { computed } from "vue";

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  specialties: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(["update:modelValue"]);

function update(patch) {
  emit("update:modelValue", { ...props.modelValue, ...patch });
}

const query = computed({
  get: () => props.modelValue.query,
  set: (value) => update({ query: value })
});

const specialty = computed({
  get: () => props.modelValue.specialty,
  set: (value) => update({ specialty: value })
});

const onlyWithSlots = computed({
  get: () => props.modelValue.onlyWithSlots,
  set: (value) => update({ onlyWithSlots: value })
});

const sortBy = computed({
  get: () => props.modelValue.sortBy,
  set: (value) => update({ sortBy: value })
});
</script>

<template>
  <section class="filter-bar">
    <p class="filter-bar__field">
      <label class="filter-bar__label" for="filter-query">Поиск по ФИО врача</label>
      <input id="filter-query" class="filter-bar__input" type="text" v-model.trim="query" placeholder="Например: Талипов">
    </p>
    <p class="filter-bar__field">
      <label class="filter-bar__label" for="filter-specialty">Специализация</label>
      <select id="filter-specialty" class="filter-bar__select" v-model="specialty">
        <option value="all">Все специализации</option>
        <option v-for="item in specialties" :key="item" :value="item">{{ item }}</option>
      </select>
    </p>
    <p class="filter-bar__field">
      <label class="filter-bar__label" for="filter-sort">Сортировка</label>
      <select id="filter-sort" class="filter-bar__select" v-model="sortBy">
        <option value="experience-desc">По стажу (убывание)</option>
        <option value="experience-asc">По стажу (возрастание)</option>
        <option value="price-asc">По стоимости приёма (возрастание)</option>
        <option value="price-desc">По стоимости приёма (убывание)</option>
      </select>
    </p>
    <p class="filter-bar__check">
      <input id="filter-slots" type="checkbox" v-model="onlyWithSlots">
      <label for="filter-slots">Есть свободные слоты сегодня</label>
    </p>
  </section>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: $space-m;
  background-color: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-m;
  padding: $space-m $space-l;

  &__field {
    display: flex;
    flex-direction: column;
    gap: $space-xs;
    min-width: 180px;
    flex: 1 1 180px;
  }

  &__label {
    font-size: 14px;
    font-weight: 500;
  }

  &__input,
  &__select {
    padding: $space-s $space-m;
    border: 1px solid $color-border;
    border-radius: 6px;
    font-family: inherit;
    font-size: 16px;
    color: $color-text;
    background-color: $color-surface;
    transition: border-color $transition-base;

    &:hover {
      border-color: $color-primary;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 1px;
    }
  }

  &__check {
    display: flex;
    align-items: center;
    gap: $space-xs;
    padding-bottom: $space-s;
  }
}
</style>