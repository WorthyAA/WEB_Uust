import { Doctor } from "./doctor.js";

export function showLoader(container) {
  const loader = document.createElement("div");
  loader.classList.add("loader");
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", "Загрузка данных");
  container.replaceChildren(loader);
}

export function showError(container, message) {
  const status = document.createElement("p");
  status.classList.add("status", "status_error");
  status.setAttribute("role", "alert");
  status.textContent = message;
  container.replaceChildren(status);
}

export function setStatus(element, message, isError) {
  element.textContent = message;
  element.hidden = false;
  element.classList.toggle("status_error", Boolean(isError));
}

export function renderCatalog(doctors, container) {
  container.replaceChildren();
  doctors.forEach((item) => {
    const doctor = new Doctor(item);
    container.append(doctor.render());
  });
}

export function renderMedCards(cards, container) {
  container.replaceChildren();
  if (cards.length === 0) {
    const empty = document.createElement("li");
    empty.classList.add("medcard__empty");
    empty.textContent = "Зарегистрированных карт пока нет.";
    container.append(empty);
    return;
  }
  cards.forEach((card) => {
    const item = document.createElement("li");
    item.classList.add("medcard__item");
    item.dataset.id = card.id;

    const fio = document.createElement("p");
    fio.classList.add("medcard__fio");
    fio.textContent = card.fio;

    const age = document.createElement("p");
    age.classList.add("medcard__text");
    age.textContent = `Возраст: ${card.age}`;

    const allergies = document.createElement("p");
    allergies.classList.add("medcard__text");
    allergies.textContent = `Аллергии: ${card.allergies}`;

    item.append(fio, age, allergies);
    container.append(item);
  });
}

export function renderSchedule(doctor, appointments, container) {
  container.replaceChildren();

  const nav = document.createElement("section");
  nav.classList.add("schedule-nav", "page__sticky");
  nav.setAttribute("aria-label", "Дни записи");

  const navList = document.createElement("ul");
  navList.classList.add("schedule-nav__list");

  doctor.schedule.forEach((day, index) => {
    const item = document.createElement("li");
    item.classList.add("schedule-nav__item");
    const link = document.createElement("a");
    link.classList.add("schedule-nav__link");
    if (index === 0) {
      link.classList.add("schedule-nav__link_current");
    }
    link.setAttribute("href", `#day-${day.key}`);
    link.textContent = day.short;
    item.append(link);
    navList.append(item);
  });

  nav.append(navList);
  container.append(nav);

  doctor.schedule.forEach((day) => {
    const dayBlock = document.createElement("section");
    dayBlock.classList.add("slots-day", "schedule__day");
    dayBlock.id = `day-${day.key}`;

    const title = document.createElement("h2");
    title.classList.add("slots-day__title");
    title.textContent = day.title;

    const list = document.createElement("ul");
    list.classList.add("slots-day__list");

    day.slots.forEach((time) => {
      const slot = document.createElement("li");
      slot.classList.add("slots-day__slot");
      const slotId = `${day.key}-${time.replace(":", "")}`;
      slot.dataset.id = slotId;
      if (appointments.some((appointment) => appointment.slotId === slotId)) {
        slot.classList.add("slots-day__slot_taken");
        slot.setAttribute("aria-disabled", "true");
      }
      slot.textContent = time;
      list.append(slot);
    });

    dayBlock.append(title, list);
    container.append(dayBlock);
  });
}