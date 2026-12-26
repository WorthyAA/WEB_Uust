<script setup>
defineProps({
  slots: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(["select"]);
</script>

<template>
  <ul class="slots">
    <li v-for="time in slots" :key="time" class="slots__item">
      <button class="slots__button" type="button" @click="emit('select', time)">
        {{ time }}
      </button>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.slots {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: $space-xs;

  &__button {
    padding: $space-xs $space-m;
    border: 1px solid $color-border;
    border-radius: 6px;
    background-color: $color-surface;
    font-family: inherit;
    font-size: 14px;
    cursor: pointer;
    transition: background-color $transition-base, border-color $transition-base;

    &:hover {
      background-color: $color-accent;
      border-color: $color-primary;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }
  }
}
</style>