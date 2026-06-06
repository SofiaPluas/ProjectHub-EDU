// Importa useState para manejar estado en el componente
import { useState } from "react";

// Importa herramientas de navegación de react-router-dom
import { useNavigate, Link } from "react-router-dom";

// Importa instancia de tu API (Axios u otro cliente HTTP)
import api from "../api";

// Componente Login
export default function Login() {
  // Estados del formulario
  const [email, setEmail] = useState("");        // almacena email
  const [password, setPassword] = useState("");  // almacena contraseña
  const [remember, setRemember] = useState(false); // checkbox "recordarme"
  const [loading, setLoading] = useState(false); // estado de carga

  // Hook para redirigir a otras rutas
  const navigate = useNavigate();

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // evita recargar la página

    // Validación básica
    if (!email || !password) {
      alert("Completa todos los campos");
      return;
    }

    try {
      setLoading(true); // activa estado de carga

      // Petición al backend para login
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // Guarda el token en localStorage (si el backend lo envía)
      localStorage.setItem("token", res.data.token);

      console.log("Login correcto:", res.data);

      alert("Bienvenido");

      // Redirige al dashboard después del login
      navigate("/dashboard");

    } catch (error) {
      console.error(error);

      // Obtiene mensaje de error del backend o usa uno genérico
      const msg =
        error?.response?.data?.message ||
        "Error al iniciar sesión";

      alert(msg);

    } finally {
      setLoading(false); // desactiva loading siempre
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
      
      {/* Formulario de login */}
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-full max-w-md"
      >

        {/* Título */}
        <h1 className="text-3xl font-bold mb-6 text-center">
          Iniciar sesión
        </h1>

        {/* INPUT EMAIL */}
        <input
          type="email"
          placeholder="Correo electrónico"
          className="w-full mb-4 p-3 rounded-lg bg-zinc-800 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)} // actualiza estado
          required
        />

        {/* INPUT PASSWORD */}
        <input
          type="password"
          placeholder="Contraseña"
          className="w-full mb-4 p-3 rounded-lg bg-zinc-800 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)} // actualiza estado
          required
        />

        {/* OPCIONES: RECORDAR + OLVIDÓ CONTRASEÑA */}
        <div className="flex items-center justify-between mb-4 text-sm text-zinc-400">

          {/* Checkbox "Recordarme" */}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Recordarme
          </label>

          {/* Botón de recuperar contraseña (placeholder) */}
          <button
            type="button"
            className="text-purple-400 hover:underline"
            onClick={() => alert("Aquí irá recuperación de contraseña")}
          >
            ¿Olvidaste tu contraseña?
          </button>

        </div>

        {/* BOTÓN DE LOGIN */}
        <button
          type="submit"
          disabled={loading} // desactiva mientras carga
          className="w-full bg-purple-600 py-3 rounded-lg hover:bg-purple-700 text-white mb-4 disabled:opacity-50"
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        {/* LINK A REGISTRO */}
        <p className="text-center text-zinc-400">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="text-purple-400 hover:underline">
            Regístrate
          </Link>
        </p>

      </form>
    </div>
  );
}
