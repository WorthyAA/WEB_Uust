<script setup>
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCatalogStore } from "../stores/catalog.js";
import { useAppointmentStore } from "../stores/appointment.js";
import TimeSlotList from "../components/TimeSlotList.vue";

const route = useRoute();
const router = useRouter();
const catalogStore = useCatalogStore();
const appointmentStore = useAppointmentStore();

const doctorId = computed(() => Number(route.params.id));
const doctor = computed(() => catalogStore.getById(doctorId.value));

onMounted(() => {
  catalogStore.loadDoctors();
});

function handleSelectSlot(time) {
  appointmentStore.selectSlot({
    doctorId: doctor.value.id,
    fullName: doctor.value.fullName,
    specialty: doctor.value.specialty,
    time,
    price: doctor.value.consultationPrice
  });
  router.push({ name: "checkout" });
}
</script>

<template>
  <p v-if="catalogStore.isLoading" class="page-status">Загружаем данные врача…</p>
  <section v-else-if="!doctor" class="not-found">
    <h1 class="not-found__title">Врач не найден</h1>
    <p class="not-found__text">Специалиста с идентификатором {{ route.params.id }} в каталоге нет.</p>
    <RouterLink class="button button_primary" :to="{ name: 'catalog' }">Вернуться в каталог</RouterLink>
  </section>
  <article v-else class="doctor-profile">
    <h1 class="doctor-profile__name">{{ doctor.fullName }}</h1>
    <figure class="doctor-profile__figure">
      <img class="doctor-profile__photo" :src="doctor.imageUrl" :alt="`Фотография врача ${doctor.fullName}`">
      <figcaption class="doctor-profile__caption">{{ doctor.fullName }}, {{ doctor.specialty }}</figcaption>
    </figure>
    <section class="profile-section">
      <h2 class="profile-section__title">Образование</h2>
      <p class="profile-section__text">{{ doctor.education }}</p>
    </section>
    <section class="profile-section">
      <h2 class="profile-section__title">Опыт и характеристики</h2>
      <p class="profile-section__text">
        Стаж {{ doctor.experienceYears }} лет. Приём {{ doctor.consultationPrice }} руб.
        Рейтинг {{ doctor.rating }}.{{ doctor.hasOnline ? " Есть онлайн-консультация." : "" }}
      </p>
    </section>
    <section class="profile-section">
      <h2 class="profile-section__title">Отзывы пациентов</h2>
      <ul class="profile-section__list">
        <li v-for="review in doctor.reviews" :key="review" class="profile-section__item">{{ review }}</li>
      </ul>
    </section>
    <section class="profile-section">
      <h2 class="profile-section__title">Свободные слоты</h2>
      <TimeSlotList v-if="doctor.availableSlots.length > 0" :slots="doctor.availableSlots" @select="handleSelectSlot" />
      <p v-else class="profile-section__text">Свободных слотов сегодня нет.</p>
    </section>
  </article>
</template>