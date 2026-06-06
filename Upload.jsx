import { useState } from "react";
import axios from "axios";

export default function Upload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !file) {
      alert("Completa todos los campos");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:3000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`, // 🔐 IMPORTANTE si usas login
          },
        }
      );

      console.log("SUBIDO:", res.data);

      alert("Proyecto subido correctamente 🚀");

      setTitle("");
      setDescription("");
      setFile(null);

      // 🔄 reset input file (importante)
      document.getElementById("fileInput").value = "";

    } catch (error) {
      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Error al subir archivo"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <h1 className="text-3xl font-bold mb-6">
        Subir Proyecto
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">

        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 bg-zinc-900 border border-zinc-700 rounded"
        />

        <textarea
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2 bg-zinc-900 border border-zinc-700 rounded"
        />

        <input
          id="fileInput"
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="p-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Subiendo..." : "Subir proyecto"}
        </button>

      </form>
    </div>
  );
}
