<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false
  }
});

defineEmits(["close"]);
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="modal" role="dialog" aria-modal="true">
      <div class="modal__window">
        <header class="modal__header">
          <slot name="header"></slot>
        </header>
        <div class="modal__body">
          <slot></slot>
        </div>
        <footer class="modal__footer">
          <slot name="footer"></slot>
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.modal {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: $space-m;
  background-color: rgba(22, 34, 46, 0.55);

  &__window {
    display: grid;
    gap: $space-m;
    width: 100%;
    max-width: 480px;
    background-color: $color-surface;
    border-radius: $radius-m;
    box-shadow: $shadow-card;
    padding: $space-l;
  }

  &__header {
    font-size: 20px;
    font-weight: 700;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
  }
}
</style>