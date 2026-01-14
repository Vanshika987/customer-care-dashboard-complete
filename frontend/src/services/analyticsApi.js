import axios from "axios";

const BASE_URL = "http://localhost:8080/analytics";

export const fetchStatusSummary = async () => {
  const res = await axios.get(`${BASE_URL}/status-summary`);
  return res.data;
};

export const fetchFailureTrends = async () => {
  const res = await axios.get(`${BASE_URL}/failure-trends`);
  return res.data;
};
