import "./scss/style.scss";
import { fetchDoctors, fetchAppointments, createAppointment } from "./api.js";
import { analyzeDoctors } from "./doctor.js";
import { showLoader, showError, setStatus, renderCatalog, renderSchedule, renderMedCards } from "./ui.js";
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from "./storage.js";

let medCards = loadFromStorage(STORAGE_KEYS.cards, []);

async function initCatalog() {
  const container = document.querySelector("#catalog-container");
  if (!container) {
    return;
  }
  showLoader(container);
  try {
    const doctors = await fetchDoctors();
    renderCatalog(doctors, container);
    analyzeDoctors(doctors);
  } catch (error) {
    showError(container, `Не удалось загрузить каталог врачей: ${error.message}. Проверьте, что json-server запущен на порту 3000.`);
  }
}

async function initDetail() {
  const container = document.querySelector("#schedule-container");
  if (!container) {
    return;
  }
  showLoader(container);
  try {
    const [doctors, appointments] = await Promise.all([fetchDoctors(), fetchAppointments()]);
    const doctor = doctors.find((item) => item.id === 1);
    renderSchedule(doctor, appointments, container);
    initSlotDelegation(container, doctor, appointments);
  } catch (error) {
    showError(container, `Не удалось загрузить расписание: ${error.message}. Проверьте, что json-server запущен на порту 3000.`);
  }
}

function initSlotDelegation(container, doctor, appointments) {
  container.addEventListener("click", async (event) => {
    const slot = event.target.closest(".slots-day__slot");
    if (!slot || slot.classList.contains("slots-day__slot_taken")) {
      return;
    }
    const dayBlock = slot.closest(".slots-day");
    const status = document.querySelector("#schedule-status");
    if (status) {
      setStatus(status, "Резервирую слот…", false);
    }
    try {
      const appointment = await createAppointment({
        slotId: slot.dataset.id,
        doctorId: doctor.id,
        day: dayBlock ? dayBlock.querySelector(".slots-day__title").textContent : "",
        time: slot.textContent
      });
      appointments.push(appointment);
      slot.classList.add("slots-day__slot_taken");
      slot.setAttribute("aria-disabled", "true");
      if (status) {
        setStatus(status, `Слот ${slot.textContent} зарезервирован: запись № ${appointment.id} создана на сервере.`, false);
      }
      console.log("Слот зарезервирован:", appointment);
    } catch (error) {
      if (status) {
        setStatus(status, `Ошибка резервирования слота: ${error.message}`, true);
      }
    }
  });
}

function initMedCardForm() {
  const form = document.querySelector("#med-card-form");
  const container = document.querySelector("#cards-container");
  if (!form || !container) {
    return;
  }
  renderMedCards(medCards, container);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    medCards.push({
      id: Date.now(),
      fio: String(data.get("fio")).trim(),
      age: Number(data.get("age")),
      allergies: String(data.get("allergies")).trim() || "не указаны"
    });
    saveToStorage(STORAGE_KEYS.cards, medCards);
    renderMedCards(medCards, container);
    form.reset();
  });
}

function initBookingForm() {
  const form = document.querySelector("#booking-form");
  const status = document.querySelector("#booking-status");
  if (!form || !status) {
    return;
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    setStatus(status, "Отправляю запись на сервер…", false);
    try {
      const appointment = await createAppointment({
        slotId: `form-${Date.now()}`,
        fio: String(data.get("fio")).trim(),
        branch: String(data.get("branch")),
        date: String(data.get("appointment_date")),
        time: String(data.get("appointment_time")),
        source: "form"
      });
      setStatus(status, `Запись оформлена: на сервере создана запись № ${appointment.id}.`, false);
      form.reset();
    } catch (error) {
      setStatus(status, `Не удалось оформить запись: ${error.message}`, true);
    }
  });
}

initCatalog();
initDetail();
initMedCardForm();
initBookingForm();