import axiosClient from "./axiosClient";
const audioApi = {

  getAll: () => {
    return axiosClient.get("/audio-guides");
  },

  create: (data) => {
    return axiosClient.post("/audio-guides", data);
  },

  update: (id, data) => {
    return axiosClient.put(`/audio-guides/${id}`, data);
  },

  remove: (id) => {
    return axiosClient.delete(`/audio-guides/${id}`);
  }

};

export default audioApi;