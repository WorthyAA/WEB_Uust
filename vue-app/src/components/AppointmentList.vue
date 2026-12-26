<script setup>
defineProps({
  appointments: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(["cancel-appointment"]);
</script>

<template>
  <ul v-if="appointments.length > 0" class="appointments-list">
    <li v-for="item in appointments" :key="item.id" class="appointment-item">
      <p class="appointment-item__text">
        {{ item.doctorName }}, {{ item.specialty }} — {{ item.time }}.
        Пациент: {{ item.patientName }}. Стоимость: {{ item.price }} руб.
      </p>
      <button class="appointment-item__cancel" type="button" @click="emit('cancel-appointment', item.id)">
        Отменить запись
      </button>
    </li>
  </ul>
  <p v-else class="appointments-list__empty">
    Записей пока нет: выберите свободный слот в каталоге и подтвердите приём.
  </p>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.appointments-list {
  list-style: none;
  display: grid;
  gap: $space-s;

  &__empty {
    color: $color-muted;
  }
}

.appointment-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: $space-m;
  background-color: $color-surface;
  border: 1px solid $color-border;
  border-left: 4px solid $color-primary;
  border-radius: $radius-m;
  padding: $space-m $space-l;

  &__text {
    color: $color-text;
  }

  &__cancel {
    padding: $space-xs $space-m;
    border: 1px solid $color-border;
    border-radius: 6px;
    background: transparent;
    color: #b3261e;
    font-family: inherit;
    font-size: 14px;
    cursor: pointer;
    transition: background-color $transition-base, border-color $transition-base;

    &:hover {
      background-color: #fdecea;
      border-color: #b3261e;
    }

    &:focus-visible {
      outline: 2px solid #b3261e;
      outline-offset: 2px;
    }
  }
}
</style>