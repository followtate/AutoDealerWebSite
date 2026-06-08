import api from "./axiosInstance";

export const dealershipsApi = {
  getAll: () => api.get("/dealerships"),
};
