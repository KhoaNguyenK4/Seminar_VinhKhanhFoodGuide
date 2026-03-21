// import axiosClient from "./axiosClient";

// const locationApi = {
//   getAll() {
//     return axiosClient.get("/locations");
//   },

//   create(data) {
//     return axiosClient.post("/locations", data);
//   },

//   delete(id) {
//     return axiosClient.delete(`/locations/${id}`);
//   },

//   update(id, data) {
//     return axiosClient.put(`/locations/${id}`, data);
//   }
// };

// export default locationApi;

// src/api/locationApi.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/locations";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`
  };
};

const locationApi = {

  getAll() {
    return axios.get(API_URL, {
      headers: getAuthHeader()
    });
  },

  create(data) {
    return axios.post(API_URL, data, {
      headers: getAuthHeader()
    });
  },

  update(id, data) {
    return axios.put(`${API_URL}/${id}`, data, {
      headers: getAuthHeader()
    });
  },

  delete(id) {
    return axios.delete(`${API_URL}/${id}`, {
      headers: getAuthHeader()
    });
  }

};

export default locationApi;