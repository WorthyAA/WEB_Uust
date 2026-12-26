<script setup>
import { reactive, ref, computed } from "vue";

const props = defineProps({
  pendingSlot: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(["created"]);

const form = reactive({
  patientName: "",
  policy: ""
});
const submitted = ref(false);

const errors = computed(() => {
  const result = {};
  if (form.patientName.length < 5) {
    result.patientName = "Укажите ФИО пациента полностью (не короче 5 символов).";
  }
  if (!/^[0-9]{16}$/.test(form.policy)) {
    result.policy = "Номер полиса ОМС состоит из 16 цифр без пробелов.";
  }
  if (!props.pendingSlot) {
    result.slot = "Слот не выбран: закройте окно и кликните по свободному времени в каталоге.";
  }
  return result;
});

const isValid = computed(() => Object.keys(errors.value).length === 0);

function onSubmit() {
  submitted.value = true;
  if (!isValid.value) {
    return;
  }
  emit("created", {
    id: Date.now(),
    doctorId: props.pendingSlot.doctorId,
    doctorName: props.pendingSlot.fullName,
    specialty: props.pendingSlot.specialty,
    time: props.pendingSlot.time,
    price: props.pendingSlot.price,
    patientName: form.patientName,
    policy: form.policy
  });
  form.patientName = "";
  form.policy = "";
  submitted.value = false;
}
</script>

<template>
  <form class="checkout-form" @submit.prevent="onSubmit">
    <p v-if="pendingSlot" class="checkout-form__slot">
      Врач: {{ pendingSlot.fullName }} ({{ pendingSlot.specialty }}).
      Время: {{ pendingSlot.time }}. Стоимость: {{ pendingSlot.price }} руб.
    </p>
    <p v-else class="checkout-form__slot">Слот не выбран.</p>
    <p class="checkout-form__field">
      <label class="checkout-form__label" for="patient-name">ФИО пациента</label>
      <input id="patient-name" class="checkout-form__input" type="text" v-model.trim="form.patientName">
      <span v-if="submitted && errors.patientName" class="checkout-form__error">{{ errors.patientName }}</span>
    </p>
    <p class="checkout-form__field">
      <label class="checkout-form__label" for="policy">Номер полиса ОМС</label>
      <input id="policy" class="checkout-form__input" type="text" inputmode="numeric" v-model.trim="form.policy">
      <span v-if="submitted && errors.policy" class="checkout-form__error">{{ errors.policy }}</span>
    </p>
    <p v-if="submitted && errors.slot" class="checkout-form__error">{{ errors.slot }}</p>
    <p class="checkout-form__actions">
      <button class="button button_primary" type="submit">Подтвердить запись</button>
    </p>
  </form>
</template>

<style lang="scss" scoped>
@use "../assets/scss/variables" as *;

.checkout-form {
  display: grid;
  gap: $space-m;

  &__field {
    display: flex;
    flex-direction: column;
    gap: $space-xs;
  }

  &__label {
    font-weight: 500;
  }

  &__input {
    width: 100%;
    padding: $space-s $space-m;
    border: 1px solid $color-border;
    border-radius: 6px;
    font-family: inherit;
    font-size: 16px;
    color: $color-text;
    background-color: $color-surface;
    transition: border-color $transition-base;

    &:hover {
      border-color: $color-primary;
    }

    &:focus-visible {
      outline: 2px solid $color-primary;
      outline-offset: 1px;
    }
  }

  &__slot {
    color: $color-muted;
  }

  &__error {
    color: #b3261e;
    font-size: 14px;
  }

  &__actions {
    display: flex;
  }
}
</style>