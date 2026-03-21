import axiosClient from "./axiosClient";

const audioTranslationApi = {
  getByAudio(audioId) {
    return axiosClient.get(`/audios/${audioId}/translations`);
  },

  create(audioId, data) {
    return axiosClient.post(
      `/audios/${audioId}/translations`,
      data
    );
  },

  update(id, data) {
    return axiosClient.put(`/translations/${id}`, data);
  },

  delete(id) {
    return axiosClient.delete(`/translations/${id}`);
  }
};

export default audioTranslationApi;
