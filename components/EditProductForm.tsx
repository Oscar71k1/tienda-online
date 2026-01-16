"use client";

import { useState, useCallback, useMemo, memo } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Producto {
  id: string;
  nombre: string;
  precio: number;
  foto: string | null;
}

interface EditProductFormProps {
  producto: Producto;
}

function EditProductForm({ producto }: EditProductFormProps) {
  const [nombre, setNombre] = useState(producto.nombre);
  const [precio, setPrecio] = useState(producto.precio.toString());
  const [foto, setFoto] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  // Memoizar cliente de Supabase
  const supabase = useMemo(() => createClient(), []);

  // Memoizar handlers
  const handleNombreChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setNombre(e.target.value);
  }, []);

  const handlePrecioChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPrecio(e.target.value);
  }, []);

  const handleFotoChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFoto(e.target.files?.[0] || null);
  }, []);

  const handleCancel = useCallback(() => {
    router.back();
  }, [router]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let fotoUrl = producto.foto;

      if (foto) {
        const fileExt = foto.name.split(".").pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `productos/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("productos")
          .upload(filePath, foto);

        if (uploadError) {
          setError("Error al subir la imagen");
          return;
        }

        const {
          data: { publicUrl },
        } = supabase.storage.from("productos").getPublicUrl(filePath);
        fotoUrl = publicUrl;
      }

      const { error: updateError } = await supabase
        .from("productos")
        .update({
          nombre,
          precio: parseFloat(precio),
          foto: fotoUrl || null,
        })
        .eq("id", producto.id);

      if (updateError) {
        setError(updateError.message);
        return;
      }

      router.push("/admin/productos");
      router.refresh();
    } catch (err) {
      setError("Error al actualizar el producto");
    } finally {
      setLoading(false);
    }
  }, [nombre, precio, foto, producto, supabase, router]);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}
      <div>
        <label
          htmlFor="nombre"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Nombre del producto
        </label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={handleNombreChange}
          required
          className="input-field"
          placeholder="Nombre del producto"
        />
      </div>
      <div>
        <label
          htmlFor="precio"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Precio
        </label>
        <input
          id="precio"
          type="number"
          step="0.01"
          min="0"
          value={precio}
          onChange={handlePrecioChange}
          required
          className="input-field"
          placeholder="0.00"
        />
      </div>
      {producto.foto && (
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Foto actual
          </label>
          <div className="w-32 h-32 relative bg-neutral-100 rounded overflow-hidden">
            <Image
              src={producto.foto}
              alt={producto.nombre}
              fill
              className="object-cover"
            />
          </div>
        </div>
      )}
      <div>
        <label
          htmlFor="foto"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          {producto.foto ? "Cambiar foto" : "Foto del producto"}
        </label>
        <input
          id="foto"
          type="file"
          accept="image/*"
          onChange={handleFotoChange}
          className="input-field"
        />
        <p className="text-xs text-neutral-500 mt-1">
          Formatos aceptados: JPG, PNG, GIF
        </p>
      </div>
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={handleCancel}
          className="btn-secondary"
        >
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Guardando..." : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}

// Memoizar el componente
export default memo(EditProductForm);

