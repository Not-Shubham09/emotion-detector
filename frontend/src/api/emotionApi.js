import axios from "axios";

const BASE = "http://localhost:5000";

export const detectEmotion = (base64Image) =>
  axios.post(`${BASE}/detect`, { image: base64Image });

export const getHistory = () =>
  axios.get(`${BASE}/history`);