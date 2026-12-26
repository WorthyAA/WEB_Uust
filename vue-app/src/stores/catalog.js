import { defineStore } from "pinia";
import doctorsData from "../data/doctors.js";

export const useCatalogStore = defineStore("catalog", {
  state: () => ({
    doctors: [],
    isLoading: false,
    error: ""
  }),
  getters: {
    getById: (state) => (id) => state.doctors.find((doctor) => doctor.id === id),
    specialties: (state) => [...new Set(state.doctors.map((doctor) => doctor.specialty))]
  },
  actions: {
    async loadDoctors() {
      if (this.doctors.length > 0) {
        return;
      }
      this.isLoading = true;
      this.error = "";
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        this.doctors = doctorsData.map((doctor) => ({ ...doctor }));
      } catch (error) {
        this.error = "Не удалось загрузить каталог врачей.";
      } finally {
        this.isLoading = false;
      }
    }
  }
});