export function logErrorToFile(error) {
  const logEntry = `[${new Date().toISOString()}] ${error?.message || "Error desconocido"}\n`;

  try {
    // Guardar temporalmente en localStorage (simula un log persistente)
    const currentLogs = localStorage.getItem("app_error_log") || "";
    localStorage.setItem("app_error_log", currentLogs + logEntry);

    // También mostrar en consola en desarrollo
    if (import.meta.env.DEV) {
      console.error("📜 Error logueado:", error);
    }
  } catch (err) {
    console.error("Error guardando en log:", err);
  }
}
