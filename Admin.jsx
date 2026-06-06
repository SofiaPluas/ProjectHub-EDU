// Importa los hooks de React
import { useEffect, useState } from "react";

// Importa la configuración de Axios para hacer peticiones al backend
import api from "../api";

export default function Admin() {
  // Estado que almacenará la lista de usuarios
  const [users, setUsers] = useState([]);

  // Se ejecuta una vez cuando el componente se monta
  useEffect(() => {
    fetchUsers();
  }, []);

  // Obtiene todos los usuarios desde el backend
  const fetchUsers = async () => {
    const res = await api.get("/users"); // GET /users
    setUsers(res.data); // Guarda los usuarios en el estado
  };

  // Bloquea a un usuario por su ID
  const blockUser = async (id) => {
    await api.put(`/users/block/${id}`); // PUT /users/block/:id
    fetchUsers(); // Recarga la lista actualizada
  };

  // Convierte un usuario en administrador
  const makeAdmin = async (id) => {
    await api.put(`/users/admin/${id}`); // PUT /users/admin/:id
    fetchUsers(); // Recarga la lista actualizada
  };

  return (
    // Contenedor principal del panel
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      {/* Título del panel */}
      <h1 className="text-3xl font-bold mb-6">
        Panel Admin 👑
      </h1>

      {/* Lista de usuarios */}
      <div className="grid gap-4">

        {/* Recorre el array de usuarios */}
        {users.map((u) => (
          <div
            key={u._id} // Clave única para React
            className="bg-zinc-900 p-4 rounded-xl flex justify-between items-center"
          >

            {/* Información del usuario */}
            <div>
              <p>{u.username}</p>
              <p className="text-sm text-zinc-400">
                {u.email}
              </p>

              <p className="text-sm">
                Role: {u.role}
                {" | "}
                Blocked: {u.isBlocked ? "Sí" : "No"}
              </p>
            </div>

            {/* Botones de acciones */}
            <div className="flex gap-2">

              {/* Botón para bloquear usuario */}
              <button
                onClick={() => blockUser(u._id)}
                className="bg-red-600 px-3 py-1 rounded"
              >
                Bloquear
              </button>

              {/* Botón para convertir en administrador */}
              <button
                onClick={() => makeAdmin(u._id)}
                className="bg-purple-600 px-3 py-1 rounded"
              >
                Hacer admin
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
