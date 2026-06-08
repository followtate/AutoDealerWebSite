import api from "./axiosInstance";

export const customersApi = {
  getAll: () => api.get("/customers"),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post("/customers", data),
  delete: (id) => api.delete(`/customers/${id}`),
  matchCar: (carId) => api.get(`/customers/match-car/${carId}`),
  wantedModel: (model) => api.get(`/customers/wanted-model/${model}`),
  getMyRequests: () => api.get("/customers/my-requests"),
};
