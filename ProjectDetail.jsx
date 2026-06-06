import { useParams } from "react-router-dom";

export default function ProjectDetail() {
  const { id } = useParams();

  // Datos de ejemplo
  const project = {
    id,
    title: "Proyecto Sistema Solar",
    description:
      "Proyecto educativo con documentación, imágenes y material de apoyo para estudiantes.",
    author: "Pedro López",
    category: "Astronomía",
    date: "2026-05-10",
    downloads: 580,
    likes: 124,
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200",
    fileUrl: "http://localhost:3000/uploads/proyecto-sistema-solar.zip",
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* Banner */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex items-end">
          <div className="p-8">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
              {project.category}
            </span>

            <h1 className="text-5xl font-bold mt-4">
              {project.title}
            </h1>

            <p className="text-zinc-300 mt-2">
              Proyecto #{project.id}
            </p>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-6xl mx-auto p-6">

        {/* Estadísticas */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">

          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
            <p className="text-zinc-400">Autor</p>
            <h3 className="font-bold">{project.author}</h3>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
            <p className="text-zinc-400">Fecha</p>
            <h3 className="font-bold">{project.date}</h3>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
            <p className="text-zinc-400">Descargas</p>
            <h3 className="font-bold">{project.downloads}</h3>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl">
            <p className="text-zinc-400">Likes</p>
            <h3 className="font-bold">{project.likes}</h3>
          </div>

        </div>

        {/* Descripción */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 mb-8">

          <h2 className="text-2xl font-bold mb-4">
            📖 Descripción
          </h2>

          <p className="text-zinc-300 leading-relaxed">
            {project.description}
          </p>

        </div>

        {/* Descarga */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-center">

          <h2 className="text-3xl font-bold mb-3">
            📦 Archivo del Proyecto
          </h2>

          <p className="text-blue-100 mb-6">
            Descarga el archivo completo del proyecto.
          </p>

          <a
            href={project.fileUrl}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-white text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
          >
            ⬇ Descargar Archivo
          </a>

        </div>

      </div>
    </div>
  );
}
