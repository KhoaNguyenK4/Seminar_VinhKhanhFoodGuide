import axios from "axios";

const API_URL = "http://localhost:8080/api/qr-codes";

const qrApi = {

  // =========================
  // GET ALL QR
  // =========================
  getAll: () => {
    return axios.get(API_URL);
  },

  // =========================
  // GET QR BY ID
  // =========================
  getById: (id) => {
    return axios.get(`${API_URL}/${id}`);
  },

  // =========================
  // GET QR BY VALUE
  // =========================
  getByValue: (qrValue) => {
    return axios.get(`${API_URL}/value/${qrValue}`);
  },

  // =========================
  // CREATE QR
  // =========================
  create: (data) => {
    return axios.post(API_URL, data);
  },

  // =========================
  // UPDATE QR
  // =========================
  update: (id, data) => {
    return axios.put(`${API_URL}/${id}`, data);
  },

  // =========================
  // DELETE QR
  // =========================
  remove: (id) => {
    return axios.delete(`${API_URL}/${id}`);
  }

};

export default qrApi;