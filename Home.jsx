// Importa el componente Link para navegar entre rutas sin recargar la página
import { Link } from "react-router-dom";

// Componente principal de la página de inicio
export default function Home() {
  return (
    // Contenedor principal que ocupa toda la pantalla
    <div className="relative min-h-screen overflow-hidden text-white flex flex-col justify-center items-center p-6">

      {/* 🌌 Imagen de fondo del espacio/galaxia */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1950&q=80')"
        }}
      />

      {/* 🌑 Capa oscura para mejorar la legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* ✨ Capa donde se dibujan las estrellas animadas */}
      <div className="stars absolute inset-0"></div>

      {/* 💫 Efectos de brillo simulando nebulosas o energía galáctica */}
      <div className="absolute inset-0">

        {/* Resplandor azul */}
        <div className="absolute top-20 left-1/3 w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />

        {/* Resplandor morado */}
        <div className="absolute bottom-20 right-1/3 w-[350px] h-[350px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      {/* Contenido principal de la página */}
      <div className="relative z-10 text-center max-w-3xl">

        {/* Título principal */}
        <h1 className="text-5xl sm:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
          ♋ ProjectHub EDU
        </h1>

        {/* Descripción o slogan de la plataforma */}
        <p className="text-zinc-300 text-lg sm:text-xl mb-10">
          Un espacio donde el conocimiento brilla como estrellas en el universo.
        </p>

        {/* Botones de navegación */}
        <div className="flex gap-4 flex-wrap justify-center">

          {/* Botón para ir a la sección de exploración */}
          <Link
            to="/explore"
            className="px-8 py-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl hover:bg-white/20 transition"
          >
            Explorar
          </Link>

          {/* Botón para iniciar sesión */}
          <Link
            to="/login"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition"
          >
            Entrar
          </Link>

        </div>
      </div>

      {/* ✨ Estilos CSS para crear y animar las estrellas */}
      <style>{`

        /* Genera estrellas usando pseudo-elementos */
        .stars::before,
        .stars::after {
          content: "";
          position: absolute;
          width: 2px;
          height: 2px;
          background: white;

          /* Dibuja múltiples estrellas mediante box-shadow */
          box-shadow:
            20px 30px white,
            40px 80px white,
            90px 120px white,
            150px 200px white,
            200px 250px white,
            300px 100px white,
            400px 300px white,
            500px 200px white,
            600px 400px white,
            700px 150px white;

          /* Animación de parpadeo */
          animation: twinkle 3s infinite alternate;
          opacity: 0.7;
        }

        /* Segunda capa de estrellas más difuminadas */
        .stars::after {
          filter: blur(1px);
          opacity: 0.4;
          animation-delay: 1.5s;
        }

        /* Animación que hace que las estrellas brillen */
        @keyframes twinkle {
          0% {
            opacity: 0.3;
            transform: scale(1);
          }

          100% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

      `}</style>

    </div>
  );
}
