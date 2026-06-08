import api from "./axiosInstance";

export const carsApi = {
  getAll: (params) => api.get("/cars", { params }),
  getById: (id) => api.get(`/cars/${id}`),

  create: async (formData) => {
    const token = localStorage.getItem("token");
    const response = await fetch("/api/cars", {
      method: "POST",
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
      body: formData,
    });
    if (!response.ok) {
      const errData = await response.json();
      throw { response: { data: errData, status: response.status } };
    }
    return response.json();
  },

  update: async (id, formData) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`/api/cars/${id}`, {
      method: "PUT",
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
      body: formData,
    });
    if (!response.ok) {
      const errData = await response.json();
      throw { response: { data: errData, status: response.status } };
    }
    return response.json();
  },

  delete: (id) => api.delete(`/cars/${id}`),
  getUnderMileage: (maxKm = 30000) =>
    api.get("/cars/query/under-mileage", { params: { maxKm } }),
  getNew: () => api.get("/cars/query/new"),
  getMostExpensive: () => api.get("/cars/query/most-expensive"),
};
