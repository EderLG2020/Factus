// src/utils/generateReferenceCode.js
export function generateReferenceCode() {
  const now = new Date();

  // Año en 2 dígitos
  const year = String(now.getFullYear()).slice(-2); // "25"
  // Día del año (001 - 366)
  const dayOfYear = String(
    Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000)
  ).padStart(3, "0");
  // Minutos del día (0000 - 1439)
  const minutesOfDay = now.getHours() * 60 + now.getMinutes();
  const minutesStr = String(minutesOfDay).padStart(4, "0");

  // 8 dígitos finales
  const code = `${year}${dayOfYear}${minutesStr}`.slice(0, 8);

  return `REF${code}`;
}
