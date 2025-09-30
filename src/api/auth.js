import api from "./axios";

const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const CLIENT_SECRET = import.meta.env.VITE_CLIENT_SECRET;

export const login = async ({ username, password }) => {
  const formData = new FormData();
  formData.append("grant_type", "password");
  formData.append("client_id", CLIENT_ID);
  formData.append("client_secret", CLIENT_SECRET);
  formData.append("username", username);
  formData.append("password", password);

  const { data } = await api.post("/oauth/token", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  localStorage.setItem("access_token", data.access_token);
  localStorage.setItem("refresh_token", data.refresh_token);

  return data;
};

export const refreshToken = async () => {
  const refresh_token = localStorage.getItem("refresh_token");
  if (!refresh_token) return null;

  try {
    const formData = new FormData();
    formData.append("grant_type", "refresh_token");
    formData.append("client_id", CLIENT_ID);
    formData.append("client_secret", CLIENT_SECRET);
    formData.append("refresh_token", refresh_token);

    const { data } = await api.post("/oauth/token", formData);
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
    return data;
  } catch (error) {
    return null; // si falla el refresh
  }
};

