import api from "./axiosInstance";

export const statsApi = {
  purchasingPower: () => api.get("/stats/purchasing-power"),
};
