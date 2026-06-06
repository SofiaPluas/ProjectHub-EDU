// Importa el hook useState de React.
// Sirve para guardar y actualizar estados dentro del componente.
import { useState } from "react";

// Componente principal llamado Explore.
export default function Explore() {
  // Estado para almacenar el texto que escribe el usuario en el buscador.
  const [search, setSearch] = useState("");

  // =========================
  // DATOS DE EJEMPLO (DEMO)
  // =========================
  const projects = [
    {
      id: 1, // Identificador único
      title: "Proyecto de Física ⚡", // Nombre del proyecto
      description: "ZIP con documentación, fórmulas y ejercicios prácticos.",
      author: "Pedro", // Autor del proyecto
      category: "Física", // Categoría
      likes: 124, // Cantidad de likes
      downloads: 580, // Cantidad de descargas
      image:
        "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800",
    },
    {
      id: 2,
      title: "Sistema de Inventario 📦",
      description: "App web para gestionar productos en tiempo real.",
      author: "Ana",
      category: "Programación",
      likes: 98,
      downloads: 320,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    },
    {
      id: 3,
      title: "Exploración del Sistema Solar 🌌",
      description: "Proyecto educativo con modelos planetarios.",
      author: "Luis",
      category: "Ciencia",
      likes: 210,
      downloads: 740,
      image:
        "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800",
    },
  ];

  // =========================
  // FILTRO DE BÚSQUEDA
  // =========================
  // Filtra los proyectos según lo que el usuario escriba.
  const filteredProjects = projects.filter(
    (project) =>
      // Busca coincidencias en el título
      project.title.toLowerCase().includes(search.toLowerCase()) ||

      // Busca coincidencias en la descripción
      project.description.toLowerCase().includes(search.toLowerCase()) ||

      // Busca coincidencias en la categoría
      project.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    // Contenedor principal de toda la página
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      {/* =========================
          ENCABEZADO
      ========================= */}
      <div className="text-center mb-10">

        {/* Título principal */}
        <h1 className="text-4xl font-bold">
          🔍 Explorar Proyectos
        </h1>

        {/* Descripción */}
        <p className="text-zinc-400 mt-2">
          Descubre ideas increíbles de otros estudiantes 🚀
        </p>

        {/* Caja del buscador */}
        <div className="mt-6 flex justify-center">
          <input
            type="text"
            placeholder="Buscar proyectos..."

            // Valor actual del input
            value={search}

            // Actualiza el estado cuando el usuario escribe
            onChange={(e) => setSearch(e.target.value)}

            className="w-full max-w-xl p-3 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-purple-500 outline-none"
          />
        </div>
      </div>

      {/* =========================
          GRID DE PROYECTOS
      ========================= */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Recorre los proyectos filtrados */}
        {filteredProjects.map((project) => (

          // Tarjeta individual
          <div
            key={project.id}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:scale-[1.02] transition duration-200"
          >

            {/* Imagen del proyecto */}
            <img
              src={project.image}
              alt={project.title}
              className="h-44 w-full object-cover"
            />

            {/* Contenido de la tarjeta */}
            <div className="p-4">

              {/* Nombre del proyecto */}
              <h2 className="text-lg font-bold">
                {project.title}
              </h2>

              {/* Descripción */}
              <p className="text-zinc-400 text-sm mt-1">
                {project.description}
              </p>

              {/* Información del autor y categoría */}
              <div className="flex justify-between text-xs text-zinc-500 mt-3">
                <span>👤 {project.author}</span>
                <span>📂 {project.category}</span>
              </div>

              {/* Likes y descargas */}
              <div className="flex justify-between text-xs text-zinc-400 mt-3">
                <span>❤️ {project.likes}</span>
                <span>⬇️ {project.downloads}</span>
              </div>

              {/* =========================
                  BOTONES
              ========================= */}
              <div className="mt-4 flex flex-col gap-2">

                {/* Botón para descargar el proyecto */}
                <a
                  href={`/projects/download/${project.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center bg-green-600 hover:bg-green-700 py-2 rounded-lg transition"
                >
                  ⬇ Descargar
                </a>

                {/* Aquí podrías agregar otro botón:
                    Ver Proyecto
                    Editar
                    Compartir
                    etc.
                */}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* =========================
          MENSAJE SI NO HAY RESULTADOS
      ========================= */}
      {filteredProjects.length === 0 && (
        <div className="text-center mt-20 text-zinc-400">
          😢 No se encontraron proyectos
        </div>
      )}
    </div>
  );
}
