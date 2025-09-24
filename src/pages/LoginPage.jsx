import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import { Mail, Lock } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle"; // 👈 importamos el toggle

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Por favor, ingresa tus credenciales.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const data = await login({ username: email, password });
      console.log("Login exitoso:", data);
      navigate("/sistema");
    } catch (err) {
      console.error(err);
      setError("Credenciales inválidas o error en el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 dark:text-gray-100 
                   border border-gray-200 dark:border-gray-700 
                   p-10 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-2 text-gray-800 dark:text-gray-100 text-center">
          Iniciar sesión
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 text-center">
          Ingresa tus credenciales para continuar
        </p>

        {error && <p className="mb-4 text-red-600 text-sm text-center font-medium">{error}</p>}

        {/* Input email */}
        <div className="relative mb-5">
          <Mail
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Correo electrónico"
            required
            className="w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition"
          />
        </div>

        {/* Input password */}
        <div className="relative mb-6">
          <Lock
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            required
            className="w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition"
          />
        </div>

        {/* Botón */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black dark:bg-white dark:text-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition disabled:bg-gray-400"
        >
          {loading ? "Ingresando..." : "Entrar"}
        </button>

        {/* Opciones extra */}
        <div className="flex justify-between mt-6 text-sm text-gray-500 dark:text-gray-400">
          <button
            type="button"
            onClick={() => alert("Recuperar contraseña")}
            className="hover:text-black dark:hover:text-white transition"
          >
            ¿Olvidaste tu contraseña?
          </button>
          <button
            type="button"
            onClick={() => alert("Crear cuenta")}
            className="hover:text-black dark:hover:text-white transition"
          >
            Crear cuenta
          </button>
        </div>
      </form>
    </div>
  );
}
