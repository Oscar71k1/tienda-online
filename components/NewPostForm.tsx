"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface NewPostFormProps {
  userId: string;
}

export default function NewPostForm({ userId }: NewPostFormProps) {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: insertError } = await supabase.from("posts").insert([
        {
          titulo,
          contenido,
          autor_id: userId,
          fecha: new Date().toISOString(),
        },
      ]);

      if (insertError) {
        setError(insertError.message);
        return;
      }

      router.push("/blog");
      router.refresh();
    } catch (err) {
      setError("Error al crear el post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}
      <div>
        <label
          htmlFor="titulo"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Título
        </label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          className="input-field"
          placeholder="Título del post"
        />
      </div>
      <div>
        <label
          htmlFor="contenido"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Contenido
        </label>
        <textarea
          id="contenido"
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          required
          rows={12}
          className="input-field resize-none"
          placeholder="Escribe el contenido del post aquí..."
        />
      </div>
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary"
        >
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Publicando..." : "Publicar"}
        </button>
      </div>
    </form>
  );
}

