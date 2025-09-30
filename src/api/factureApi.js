// src/api/factureApi.js
import api from "@/api/axios";

// Bills
export const getBillByCode = async (code) => {
  const { data } = await api.get(`/v1/bills/show/${code}`);
  return data.data;
};

export const getBills = async (params = {}) => {
  const { data } = await api.get("/v1/bills", { params });
  return data.data;
};

// Crear factura
export const createFacture = async (payload = {}) => {
  const { data } = await api.post("/v1/bills/validate", payload);
  return data.data;
};

// Numbering Ranges
export const getNumberingRanges = async (params = {}) => {
  const { data } = await api.get("/v1/numbering-ranges", { params });
  return data.data;
};

export const getNumberingRangeById = async (id) => {
  const { data } = await api.get(`/v1/numbering-ranges/${id}`);
  return data.data;
};

export const createNumberingRange = async (range) => {
  const { data } = await api.post("/v1/numbering-ranges", range);
  return data.data;
};

export const updateNumberingRange = async (id, range) => {
  const { data } = await api.put(`/v1/numbering-ranges/${id}`, range);
  return data.data;
};

export const deleteNumberingRange = async (id) => {
  const { data } = await api.delete(`/v1/numbering-ranges/${id}`);
  return data.data;
};
