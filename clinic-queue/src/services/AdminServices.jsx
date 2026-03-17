import { api } from "../utils/axios"

export const AdminService = {
    getAll: async ()=>{
        const response = await api.get('/admin/clinic')
        return response.data
    },
    getAllUsers: async()=>{
        const response = await api.get('/admin/users')
        return response.data
    },
     createUsers: async (userData) => {
        const response = await api.post('/admin/users', userData);
        return response.data;
    },

}