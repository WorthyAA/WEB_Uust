<script setup>
import BaseBadge from "./BaseBadge.vue";
import TimeSlotList from "./TimeSlotList.vue";

const props = defineProps({
  doctor: { type: Object, required: true }
});

const emit = defineEmits(["select-slot"]);

function onSelectSlot(time) {
  emit("select-slot", {
    doctorId: props.doctor.id,
    fullName: props.doctor.fullName,
    specialty: props.doctor.specialty,
    time,
    price: props.doctor.consultationPrice
  });
}
</script>

<template>
  <article class="doctor-card" :class="{ 'doctor-card_academic': doctor.degree }">
    <BaseBadge :variant="doctor.degree ? 'academic' : 'category'">
      {{ doctor.degree ? "Кандидат мед. наук" : "Высшая категория" }}
    </BaseBadge>
    <RouterLink class="doctor-card__media" :to="{ name: 'detail', params: { id: doctor.id } }">
      <img class="doctor-card__image" :src="doctor.imageUrl" :alt="`Фотография врача ${doctor.fullName}`">
    </RouterLink>
    <div class="doctor-card__body">
      <h3 class="doctor-card__title">{{ doctor.fullName }}</h3>
      <p class="doctor-card__specialty">{{ doctor.specialty }}</p>
      <p class="doctor-card__text">
        Стаж {{ doctor.experienceYears }} лет. Приём {{ doctor.consultationPrice }} руб. Рейтинг {{ doctor.rating }}.
      </p>
      <p v-if="doctor.hasOnline" class="doctor-card__text">Есть онлайн-консультация.</p>
      <TimeSlotList v-if="doctor.availableSlots.length > 0" :slots="doctor.availableSlots" @select="onSelectSlot" />
      <p v-else class="doctor-card__text">Свободных слотов сегодня нет.</p>
      <p class="doctor-card__actions">
        <RouterLink class="doctor-card__link" :to="{ name: 'detail', params: { id: doctor.id } }">
          Подробнее о враче
        </RouterLink>
      </p>
    </div>
  </article>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.doctor-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: $space-m;
  min-width: 0;
  overflow: hidden;
  background-color: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-m;
  box-shadow: $shadow-card;
  padding: $space-l;
  transition: box-shadow $transition-base;

  &:hover {
    box-shadow: $shadow-card-hover;
  }

  &_academic {
    border-left: 4px solid $color-badge-academic;
  }

  &__media {
    display: block;
    min-width: 0;

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }
  }

  &__image {
    width: 100%;
    min-width: 0;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border: 1px solid $color-border;
    border-radius: $radius-m;
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: $space-xs;
    min-width: 0;
  }

  &__title {
    font-size: 20px;
  }

  &__specialty {
    color: $color-primary;
    font-weight: 600;
  }

  &__text {
    color: $color-muted;
  }

  &__link {
    color: $color-primary;
    font-weight: 600;
    text-decoration: none;
    transition: color $transition-base;

    &:hover {
      color: $color-primary-dark;
      text-decoration: underline;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 2px;
    }
  }

  @media (min-width: $bp-tablet) {
    flex-direction: row;
    align-items: center;

    .doctor-card__media {
      flex: 0 0 40%;
    }

    .doctor-card__body {
      flex: 1 1 0;
    }
  }
}
</style>