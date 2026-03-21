import axios from "axios";

const API_URL = "http://localhost:8080/api/qr-scan";

const qrLogApi = {

  // gửi request khi user scan QR
  scanQRCode: (data) => {
    return axios.post(API_URL, data);
  },

  // lấy số lượt quét theo qrId
  getScanCount: (qrId) => {
    return axios.get(`${API_URL}/count/${qrId}`);
  }

};

export default qrLogApi;