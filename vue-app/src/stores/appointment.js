import { defineStore } from "pinia";

export const STORAGE_KEY = "medzapisAppointmentsLab9";

export const useAppointmentStore = defineStore("appointment", {
  state: () => ({
    selectedSlot: null,
    appointments: JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
  }),
  getters: {
    upcomingCount: (state) => state.appointments.length,
    totalCost: (state) => state.appointments.reduce((sum, item) => sum + item.price, 0)
  },
  actions: {
    selectSlot(payload) {
      this.selectedSlot = payload;
    },
    confirmAppointment(appointment) {
      this.appointments.push(appointment);
      this.selectedSlot = null;
    },
    cancelAppointment(id) {
      this.appointments = this.appointments.filter((item) => item.id !== id);
    },
    clearAppointments() {
      this.appointments = [];
    }
  }
});