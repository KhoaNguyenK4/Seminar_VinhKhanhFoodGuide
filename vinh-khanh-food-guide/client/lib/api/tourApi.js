import axiosClient from "./axiosClient";

const tourApi = {
  getAll: () => axiosClient.get("/tours"),

getOne: (id) => axiosClient.get(`/tours/${id}`),

  create: (data) => axiosClient.post("/tours", data),

  update: (id, data) => axiosClient.put(`/tours/${id}`, data),

  delete: (id) => axiosClient.delete(`/tours/${id}`)
};

export default tourApi;