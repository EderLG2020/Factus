// src/api/factureApi.js
import api from "@/api/axios";

export const getBillByCode = async (code) => {
  const { data } = await api.get(`/v1/bills/show/${code}`);
  return data.data;
};

export const getBills = async (params = {}) => {
  const { data } = await api.get("/v1/bills", { params });
  return data.data;
};
