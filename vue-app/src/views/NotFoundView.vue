<template>
  <section class="not-found">
    <h1 class="not-found__title">Страница не найдена</h1>
    <p class="not-found__text">Адреса {{ $route.fullPath }} в приложении «МедЗапись» не существует.</p>
    <RouterLink class="button button_primary" :to="{ name: 'home' }">Вернуться на главную</RouterLink>
  </section>
</template>