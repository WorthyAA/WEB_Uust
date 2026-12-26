<script setup>
import { storeToRefs } from "pinia";
import { useAppointmentStore } from "../stores/appointment.js";

const appointmentStore = useAppointmentStore();
const { upcomingCount } = storeToRefs(appointmentStore);
</script>

<template>
  <header class="page__header site-header">
    <div class="site-header__identity">
      <RouterLink class="site-header__logo-link" :to="{ name: 'home' }" aria-label="На главную страницу МедЗапись">
        <img class="site-header__logo" src="/images/logo.jpg" alt="" width="48" height="48">
      </RouterLink>
      <p class="site-header__brand">МедЗапись — платформа записи к врачам</p>
    </div>
    <nav class="main-nav" aria-label="Основная навигация">
      <ul class="main-nav__list">
        <li class="main-nav__item">
          <RouterLink class="main-nav__link" :to="{ name: 'catalog' }">Каталог врачей</RouterLink>
        </li>
        <li class="main-nav__item">
          <RouterLink class="main-nav__link" :to="{ name: 'collection' }">
            Мои записи ({{ upcomingCount }})
          </RouterLink>
        </li>
        <li class="main-nav__item">
          <RouterLink class="main-nav__link" :to="{ name: 'checkout' }">Подтверждение приёма</RouterLink>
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

  &__logo-link {
    display: flex;
    border-radius: 50%;

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }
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
  }

  &__link.router-link-exact-active {
    background-color: $color-accent;
    color: $color-text;
    font-weight: 600;
  }
}
</style>