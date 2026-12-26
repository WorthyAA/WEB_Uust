<template>
  <footer class="page__footer site-footer">
    <address class="site-footer__contacts">
      Телефон: <a class="site-footer__link" href="tel:+79279662755">+7 (927) 966-27-55</a><br>
      Электронная почта: <a class="site-footer__link" href="mailto:adr254@internet.ru">adr254@internet.ru</a>
    </address>
    <p class="site-footer__note">© 2026 «МедЗапись». Учебный прототип.</p>
  </footer>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.site-footer {
  display: flex;
  flex-direction: column;
  gap: $space-s;
  background-color: $color-dark;
  color: $color-on-dark;
  border-radius: $radius-m;
  padding: $space-l;

  &__contacts {
    font-style: normal;
  }

  &__link {
    color: $color-link-on-dark;
    transition: color $transition-base;

    &:hover {
      color: $color-surface;
    }

    &:focus-visible {
      outline: 2px solid $color-link-on-dark;
      outline-offset: 2px;
    }
  }

  &__note {
    font-size: 14px;
    color: $color-on-dark-muted;
  }

  @media (min-width: $bp-tablet) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
  }
}
</style>