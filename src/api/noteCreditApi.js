// src/api/factureApi.js
import api from "@/api/axios";

// Obtener todas las notas de crédito (paginadas)
export const getCreditNotes = async (query = "") => {
  const { data } = await api.get(`/v1/credit-notes?${query}`);
  return data.data; // { data: [...], pagination: {...} }
};

// Obtener una nota de crédito por código
export const getCreditNoteByCode = async (code) => {
  const { data } = await api.get(`/v1/credit-notes/${code}`);
  return data.data; // nota de crédito individual
};

// Validar una nota de crédito
export const createCreditNote = async (payload) => {
  const { data } = await api.post(`/v1/credit-notes/validate`, payload);
  return data; // respuesta de validación
};
