import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      {/* HEADER (SOLO ESTE BOTÓN) */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">📊 Dashboard</h1>
          <p className="text-zinc-400 mt-2">
            Gestiona tus proyectos subidos
          </p>
        </div>

        <Link
          to="/upload"
          className="bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl transition"
        >
          ➕ Subir Proyecto
        </Link>
      </div>

      {/* ESTADÍSTICAS */}
      <div className="grid md:grid-cols-3 gap-5 mb-10">
        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <p className="text-zinc-400">Total proyectos</p>
          <h2 className="text-3xl font-bold">{projects.length}</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <p className="text-zinc-400">Archivos subidos</p>
          <h2 className="text-3xl font-bold">{projects.length}</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
          <p className="text-zinc-400">Estado</p>
          <h2 className="text-3xl font-bold text-green-400">Activo</h2>
        </div>
      </div>

      {/* PROYECTOS */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          🗂️ Mis proyectos
        </h2>

        {loading ? (
          <p className="text-zinc-400">Cargando...</p>
        ) : projects.length === 0 ? (
          <p className="text-zinc-400">
            No hay proyectos aún.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {projects.map((project) => (
              <div
                key={project._id}
                className="bg-zinc-800 rounded-2xl p-5 border border-zinc-700"
              >
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-zinc-400 text-sm mt-2">
                  {project.description}
                </p>

                <p className="text-xs text-zinc-500 mt-3">
                  ID: {project._id}
                </p>

                <a
                  href={project.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block mt-4 text-center bg-green-600 hover:bg-green-700 py-2 rounded-lg"
                >
                  ⬇ Descargar
                </a>

                <Link
                  to={`/project/${project._id}`}
                  className="block mt-3 text-center bg-blue-600 hover:bg-blue-700 py-2 rounded-lg"
                >
                  Ver
                </Link>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}
