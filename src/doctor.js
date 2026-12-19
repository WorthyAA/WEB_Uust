export class Doctor {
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

export function analyzeDoctors(doctors) {
  const experienced = doctors.filter((doctor) => doctor.experience > 10);
  const therapists = doctors.filter((doctor) => doctor.specialization === "Терапевт");
  const averagePrice = therapists.reduce((sum, doctor) => sum + doctor.price, 0) / therapists.length;
  console.log("Аналитика");
  console.log("Врачи со стажем более 10 лет:", experienced.map((doctor) => doctor.fio));
  console.log("Количество врачей со стажем более 10 лет:", experienced.length);
  console.log(`Средняя стоимость приёма у специалистов направления "Терапевт": ${averagePrice} руб.`);
}