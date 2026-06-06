// Hook para manejar estados locales del componente
import { useState } from "react";

// Herramientas de React Router
// useNavigate -> redireccionar programáticamente
// Link -> navegar sin recargar la página
import { useNavigate, Link } from "react-router-dom";

// Instancia de Axios configurada para consumir la API
import api from "../api";

// Componente de registro
export default function Register() {
  
  // Estado para almacenar el nombre de usuario
  const [username, setUsername] = useState("");

  // Estado para almacenar el email
  const [email, setEmail] = useState("");

  // Estado para almacenar la contraseña
  const [password, setPassword] = useState("");

  // Estado para controlar si la petición está cargando
  const [loading, setLoading] = useState(false);

  // Hook para navegar entre rutas
  const navigate = useNavigate();

  // Función que se ejecuta al enviar el formulario
  const handleRegister = async (e) => {

    // Evita que el formulario recargue la página
    e.preventDefault();

    // Validación básica:
    // si algún campo está vacío se muestra un mensaje
    if (!username || !email || !password) {
      alert("Completa todos los campos");
      return;
    }

    try {
      // Activa estado de carga
      setLoading(true);

      // Petición POST al backend para registrar usuario
      const res = await api.post("/auth/register", {
        username,
        email,
        password,
      });

      // Muestra la respuesta del servidor en consola
      console.log("Usuario creado:", res.data);

      // Mensaje de éxito
      alert("Usuario creado correctamente");

      // Redirecciona al login
      navigate("/login");

    } catch (error) {

      // Muestra el error completo en consola
      console.error(error);

      // Obtiene el mensaje enviado por el backend
      // Si no existe, usa un mensaje por defecto
      const msg =
        error?.response?.data?.message ||
        "Error al registrar usuario";

      // Muestra el error al usuario
      alert(msg);

    } finally {

      // Se ejecuta siempre, haya error o no
      // Desactiva el estado de carga
      setLoading(false);
    }
  };

  return (

    // Contenedor principal
    // min-h-screen -> ocupa toda la altura de la ventana
    // flex -> usa Flexbox
    // items-center -> centra verticalmente
    // justify-center -> centra horizontalmente
    // bg-zinc-950 -> fondo oscuro
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">

      {/* Formulario */}
      <form
        onSubmit={handleRegister}
        className="bg-zinc-900 p-8 rounded-xl w-full max-w-md"
      >

        {/* Título */}
        <h1 className="text-white text-3xl mb-6 font-bold">
          Registro
        </h1>

        {/* Campo Username */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          className="w-full mb-4 p-3 rounded bg-zinc-800 text-white"

          // Actualiza el estado al escribir
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Campo Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          className="w-full mb-4 p-3 rounded bg-zinc-800 text-white"

          // Actualiza el estado al escribir
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Campo Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          className="w-full mb-4 p-3 rounded bg-zinc-800 text-white"

          // Actualiza el estado al escribir
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Botón de envío */}
        <button
          type="submit"

          // Se deshabilita mientras la petición está cargando
          disabled={loading}

          className="
            w-full
            bg-purple-600
            py-3
            rounded
            text-white
            hover:bg-purple-700
            disabled:opacity-50
          "
        >

          {/* Texto dinámico */}
          {loading
            ? "Creando cuenta..."
            : "Crear cuenta"}
        </button>

        {/* Enlace al Login */}
        <p className="text-center text-zinc-400 mt-4">
          ¿Ya tienes cuenta?{" "}

          <Link
            to="/login"
            className="text-purple-400"
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  );
}
