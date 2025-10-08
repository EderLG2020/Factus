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

export const showBills = async (params = {}) => {
  const { data } = await api.get("/v1/bills/show-bill/", { params });
  return data.data;
};

// Crear factura
export const createFacture = async (payload = {}) => {
  const { data } = await api.post("/v1/bills/validate", payload);
  return data.data;
};

// Descargar PDF
export const downloadBillPDF = async (number) => {
  const { data } = await api.get(`/v1/bills/download-pdf/${number}`);
  const { file_name, pdf_base_64_encoded } = data.data;

  const byteCharacters = atob(pdf_base_64_encoded);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "application/pdf" });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${file_name}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// Descargar XML
export const downloadBillXML = async (number) => {
  const { data } = await api.get(`/v1/bills/download-xml/${number}`);
  const { file_name, xml_base_64_encoded } = data.data;

  const byteCharacters = atob(xml_base_64_encoded);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: "application/xml" });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${file_name}.xml`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// sendEmail

export const sendEmail = async (number) => {
  const { data } = await api.get(`/v1/bills/send-email/${number}`);
  console.log("Numero de referencia", number, "/n Respuesta: ", data);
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

export const deleteFactureNoValidate = async (reference_code) => {
  const { data } = await api.delete(`/v1/bills/destroy/reference/${reference_code}`);
  return data.data;
};
