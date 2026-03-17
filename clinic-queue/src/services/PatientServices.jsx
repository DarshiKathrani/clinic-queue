import { api } from "../utils/axios"

export const PatientService = {
     createAppointment: async (appointmentData) => {
        const response = await api.post('/appointments', appointmentData);
        return response.data;
    },
    getAll: async () => {
        const response = await api.get('/appointments/my');
        return response.data;
    },
    getById: async (id) => {
        const response = await api.get(`/appointments/${id}`)
        return response.data;
    }
}