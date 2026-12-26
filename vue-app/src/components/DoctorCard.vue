<script setup>
import BaseBadge from "./BaseBadge.vue";
import TimeSlotList from "./TimeSlotList.vue";

const props = defineProps({
  doctorId: { type: Number, required: true },
  fullName: { type: String, required: true },
  specialty: { type: String, required: true },
  experienceYears: { type: Number, required: true },
  consultationPrice: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  degree: { type: Boolean, default: false },
  hasOnline: { type: Boolean, default: false },
  imageUrl: { type: String, required: true },
  availableSlots: { type: Array, default: () => [] }
});

const emit = defineEmits(["select-slot"]);

function onSelectSlot(time) {
  emit("select-slot", {
    doctorId: props.doctorId,
    fullName: props.fullName,
    specialty: props.specialty,
    time,
    price: props.consultationPrice
  });
}
</script>

<template>
  <article class="doctor-card" :class="{ 'doctor-card_academic': degree }">
    <BaseBadge :variant="degree ? 'academic' : 'category'">
      {{ degree ? "Кандидат мед. наук" : "Высшая категория" }}
    </BaseBadge>
    <img class="doctor-card__image" :src="imageUrl" :alt="`Фотография врача ${fullName}`">
    <div class="doctor-card__body">
      <h3 class="doctor-card__title">{{ fullName }}</h3>
      <p class="doctor-card__specialty">{{ specialty }}</p>
      <p class="doctor-card__text">
        Стаж {{ experienceYears }} лет. Приём {{ consultationPrice }} руб. Рейтинг {{ rating }}.
      </p>
      <p v-if="hasOnline" class="doctor-card__text">Есть онлайн-консультация.</p>
      <TimeSlotList v-if="availableSlots.length > 0" :slots="availableSlots" @select="onSelectSlot" />
      <p v-else class="doctor-card__text">Свободных слотов сегодня нет.</p>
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

  @media (min-width: $bp-tablet) {
    flex-direction: row;
    align-items: center;

    &__image {
      flex: 0 0 40%;
      width: 40%;
    }

    &__body {
      flex: 1 1 0;
    }
  }
}
</style>