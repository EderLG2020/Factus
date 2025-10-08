import { Mail, Lock } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "@/api/auth";
import { showSpinner, hideSpinner } from "@/features/spinner/spinnerSlice";
import { useForm } from "react-hook-form";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (values) => {
    dispatch(showSpinner());
    try {
      const data = await login({ username: values.email, password: values.password });
      console.log("Login exitoso:", data);
      navigate("/sistema");
    } catch (err) {
      console.error(err);
      alert("Credenciales inválidas o error en el servidor.");
    } finally {
      dispatch(hideSpinner());
    }
  };

  const handleAutoFill = () => {
    setValue("email", "sandbox@factus.com.co");
    setValue("password", "sandbox2024%");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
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

        <div className="relative mb-5">
          <Mail
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            {...register("email", {
              required: "El correo es obligatorio",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Correo inválido",
              },
            })}
            className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none transition 
              ${
                errors.email
                  ? "border-red-500 focus:ring-2 focus:ring-red-500"
                  : "border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-black dark:focus:ring-white"
              }`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div className="relative mb-6">
          <Lock
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="password"
            placeholder="Contraseña"
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: {
                value: 4,
                message: "Debe tener al menos 4 caracteres",
              },
            })}
            className={`w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none transition 
              ${
                errors.password
                  ? "border-red-500 focus:ring-2 focus:ring-red-500"
                  : "border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-black dark:focus:ring-white"
              }`}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-black dark:bg-white dark:text-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition disabled:bg-gray-400"
        >
          {isSubmitting ? "Ingresando..." : "Entrar"}
        </button>

        <button
          type="button"
          onClick={handleAutoFill}
          className="block mx-auto mt-3 text-xs text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition"
        >
          Autocompletar credenciales sandbox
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
