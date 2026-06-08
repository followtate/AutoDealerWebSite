import api from "./axiosInstance";

export const ordersApi = {
  getMy: () => api.get("/orders/my"),
};
