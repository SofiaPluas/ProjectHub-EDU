import { useEffect, useState } from "react";
import api from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/me")
      .then(res => setUser(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!user) {
    return (
      <div className="text-white p-6">Cargando perfil...</div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <h1 className="text-4xl font-bold mb-6">
        👤 Perfil
      </h1>

      <div className="bg-zinc-900 p-6 rounded-2xl">

        <p>Usuario: {user.username}</p>
        <p>Email: {user.email}</p>
        <p>Proyectos: {user.projectsCount}</p>

      </div>

    </div>
  );
}
