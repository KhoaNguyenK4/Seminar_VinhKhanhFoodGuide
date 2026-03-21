import axiosClient from "./axiosClient";

const foodApi = {
  getAll() {
    return axiosClient.get("/foods");
  },

  create(data) {
    return axiosClient.post("/foods", data);
  },

  delete(id) {
    return axiosClient.delete(`/foods/${id}`);
  },

  update(id, data) {
    return axiosClient.put(`/foods/${id}`, data);
  }
};

export default foodApi;
