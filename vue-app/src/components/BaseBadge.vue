<script setup>
defineProps({
  variant: {
    type: String,
    default: "category"
  }
});
</script>

<template>
  <span class="badge" :class="`badge_${variant}`">
    <slot></slot>
  </span>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.badge {
  position: absolute;
  top: $space-s;
  left: $space-s;
  z-index: 2;
  padding: $space-xs $space-s;
  border-radius: 999px;
  color: $color-surface;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-transform: uppercase;

  &_category {
    background-color: $color-badge-category;
  }

  &_academic {
    background-color: $color-badge-academic;
  }
}
</style>