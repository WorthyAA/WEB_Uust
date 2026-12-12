"use strict";

const doctorsData = [
  { id: 1, fio: "Талипов Айдар Альфредович", specialization: "Терапевт", experience: 15, price: 6700, rating: 4.9, degree: false, hasOnline: true, services: ["Первичная консультация", "Расшифровка анализов", "Вакцинация"], branch: { name: "Центральный", address: "ул. Медицинская, 10" }, image: "images/talipov.jpg" },
  { id: 2, fio: "Петрова Мария Сергеевна", specialization: "Кардиолог", experience: 10, price: 4200, rating: 4.8, degree: true, hasOnline: true, services: ["ЭКГ", "ЭхоКГ"], branch: { name: "Центральный", address: "ул. Медицинская, 10" }, image: "images/petrova.jpg" },
  { id: 3, fio: "Сидоров Алексей Владимирович", specialization: "Невролог", experience: 8, price: 2280, rating: 4.7, degree: false, hasOnline: false, services: ["Консультация", "ЭЭГ"], branch: { name: "Северный", address: "пр. Здоровья, 25" }, image: "images/sidorov.jpg" },
  { id: 4, fio: "Кузнецова Ольга Павловна", specialization: "Терапевт", experience: 12, price: 1337, rating: 4.6, degree: false, hasOnline: true, services: ["Первичная консультация", "Оформление больничного"], branch: { name: "Северный", address: "пр. Здоровья, 25" }, image: "images/petrova.jpg" },
  { id: 5, fio: "Смирнов Дмитрий Игоревич", specialization: "Кардиолог", experience: 14, price: 6769, rating: 4.9, degree: true, hasOnline: false, services: ["ЭКГ", "Холтер-мониторинг"], branch: { name: "Южный", address: "ул. Лечебная, 3" }, image: "images/talipov.jpg" },
  { id: 6, fio: "Васильева Анна Сергеевна", specialization: "Невролог", experience: 9, price: 2800, rating: 4.5, degree: false, hasOnline: true, services: ["Консультация", "Нейромиография"], branch: { name: "Центральный", address: "ул. Медицинская, 10" }, image: "images/petrova.jpg" },
  { id: 7, fio: "Козлов Андрей Николаевич", specialization: "Терапевт", experience: 20, price: 2700, rating: 4.8, degree: true, hasOnline: false, services: ["Первичная консультация", "Диспансеризация"], branch: { name: "Южный", address: "ул. Лечебная, 3" }, image: "images/sidorov.jpg" },
  { id: 8, fio: "Михайлова Елена Владимировна", specialization: "Офтальмолог", experience: 11, price: 3000, rating: 4.7, degree: false, hasOnline: true, services: ["Проверка зрения", "Подбор очков"], branch: { name: "Центральный", address: "ул. Медицинская, 10" }, image: "images/petrova.jpg" },
  { id: 9, fio: "Новиков Павел Андреевич", specialization: "Кардиолог", experience: 7, price: 2600, rating: 4.4, degree: false, hasOnline: false, services: ["ЭКГ", "Консультация"], branch: { name: "Северный", address: "пр. Здоровья, 25" }, image: "images/talipov.jpg" },
  { id: 10, fio: "Фёдорова Ирина Максимовна", specialization: "Терапевт", experience: 13, price: 2300, rating: 4.6, degree: false, hasOnline: true, services: ["Первичная консультация", "Направление на анализы"], branch: { name: "Центральный", address: "ул. Медицинская, 10" }, image: "images/petrova.jpg" },
  { id: 11, fio: "Соколов Виктор Петрович", specialization: "Невролог", experience: 16, price: 3100, rating: 4.8, degree: true, hasOnline: false, services: ["Консультация", "Расшифровка МРТ"], branch: { name: "Южный", address: "ул. Лечебная, 3" }, image: "images/sidorov.jpg" },
  { id: 12, fio: "Егорова Дарья Алексеевна", specialization: "Офтальмолог", experience: 6, price: 2200, rating: 4.3, degree: false, hasOnline: true, services: ["Проверка зрения", "Подбор линз"], branch: { name: "Северный", address: "пр. Здоровья, 25" }, image: "images/petrova.jpg" },
  { id: 13, fio: "Морозов Сергей Владимирович", specialization: "Терапевт", experience: 11, price: 2600, rating: 4.7, degree: false, hasOnline: false, services: ["Первичная консультация", "Вакцинация"], branch: { name: "Южный", address: "ул. Лечебная, 3" }, image: "images/talipov.jpg" },
  { id: 14, fio: "Волкова Наталья Юрьевна", specialization: "Кардиолог", experience: 18, price: 3800, rating: 4.9, degree: true, hasOnline: true, services: ["ЭхоКГ", "Холтер-мониторинг"], branch: { name: "Центральный", address: "ул. Медицинская, 10" }, image: "images/petrova.jpg" },
  { id: 15, fio: "Зайцев Игорь Олегович", specialization: "Офтальмолог", experience: 9, price: 2500, rating: 4.5, degree: false, hasOnline: false, services: ["Консультация", "Проверка зрения"], branch: { name: "Северный", address: "пр. Здоровья, 25" }, image: "images/sidorov.jpg" }
];

class Doctor {
  constructor(data) {
    this.id = data.id;
    this.fio = data.fio;
    this.specialization = data.specialization;
    this.experience = data.experience;
    this.price = data.price;
    this.rating = data.rating;
    this.degree = data.degree;
    this.hasOnline = data.hasOnline;
    this.services = data.services;
    this.branch = data.branch;
    this.image = data.image;
  }

  render() {
    const card = document.createElement("article");
    card.classList.add("doctor-card", "catalog__card");
    card.dataset.id = this.id;

    const badge = document.createElement("span");
    badge.classList.add("doctor-card__badge", this.degree ? "doctor-card__badge_academic" : "doctor-card__badge_category");
    badge.textContent = this.degree ? "Кандидат мед. наук" : "Высшая категория";

    const image = document.createElement("img");
    image.classList.add("doctor-card__image");
    image.setAttribute("src", this.image);
    image.setAttribute("alt", `Фотография врача ${this.fio}`);

    const body = document.createElement("div");
    body.classList.add("doctor-card__body");

    const title = document.createElement("h3");
    title.classList.add("doctor-card__title");
    title.textContent = this.fio;

    const specialty = document.createElement("p");
    specialty.classList.add("doctor-card__specialty");
    specialty.textContent = this.specialization;

    const info = document.createElement("p");
    info.classList.add("doctor-card__text");
    info.textContent = `Стаж ${this.experience} лет. Приём ${this.price} руб. Рейтинг ${this.rating}.`;

    const extra = document.createElement("p");
    extra.classList.add("doctor-card__text");
    extra.textContent = `Филиал: ${this.branch.name}. Услуги: ${this.services.join(", ")}.${this.hasOnline ? " Есть онлайн-консультация." : ""}`;

    const actions = document.createElement("p");
    actions.classList.add("doctor-card__actions");

    const link = document.createElement("a");
    link.classList.add("doctor-card__link");
    link.setAttribute("href", "detail.html");
    link.textContent = "Подробнее о враче";

    actions.append(link);
    body.append(title, specialty, info, extra, actions);
    card.append(badge, image, body);
    return card;
  }
}

function renderCatalog() {
  const container = document.querySelector("#catalog-container");
  if (!container) {
    return;
  }
  container.textContent = "";
  doctorsData.forEach((item) => {
    const doctor = new Doctor(item);
    container.append(doctor.render());
  });
}

function analyzeDoctors() {
  const experienced = doctorsData.filter((doctor) => doctor.experience > 10);
  const therapists = doctorsData.filter((doctor) => doctor.specialization === "Терапевт");
  const averagePrice = therapists.reduce((sum, doctor) => sum + doctor.price, 0) / therapists.length;
  console.log("Аналитика");
  console.log("Врачи со стажем более 10 лет:", experienced.map((doctor) => doctor.fio));
  console.log("Количество врачей со стажем более 10 лет:", experienced.length);
  console.log(`Средняя стоимость приёма у специалистов направления "Терапевт": ${averagePrice} руб.`);
}

renderCatalog();
analyzeDoctors();