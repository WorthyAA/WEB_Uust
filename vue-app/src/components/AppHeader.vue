<script setup>
defineProps({
  appointmentsCount: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits(["toggle-appointments"]);
</script>

<template>
  <header class="page__header site-header">
    <div class="site-header__identity">
      <img class="site-header__logo" src="/images/logo.jpg" alt="" width="48" height="48">
      <p class="site-header__brand">МедЗапись — платформа записи к врачам</p>
    </div>
    <nav class="main-nav" aria-label="Основная навигация">
      <ul class="main-nav__list">
        <li class="main-nav__item">
          <a class="main-nav__link main-nav__link_current" aria-current="page" href="#">Каталог врачей</a>
        </li>
        <li class="main-nav__item">
          <button class="main-nav__link" type="button" @click="emit('toggle-appointments')">
            Мои записи ({{ appointmentsCount }})
          </button>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.site-header {
  display: flex;
  flex-direction: column;
  gap: $space-s;
  background-color: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-m;
  padding: $space-m $space-l;

  &__identity {
    display: flex;
    align-items: center;
    gap: $space-s;
  }

  &__brand {
    font-size: 20px;
    font-weight: 700;
  }

  @media (min-width: $bp-tablet) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.main-nav {
  &__list {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: $space-xs;
  }

  &__link {
    display: inline-block;
    padding: $space-xs $space-s;
    border-radius: 6px;
    color: $color-primary;
    text-decoration: none;
    transition: background-color $transition-base, color $transition-base;

    &:hover {
      background-color: $color-accent;
      color: $color-primary-dark;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }

    &_current {
      background-color: $color-accent;
      color: $color-text;
      font-weight: 600;
    }
  }
}

button.main-nav__link {
  background: transparent;
  border: none;
  font: inherit;
  cursor: pointer;
}
</style>