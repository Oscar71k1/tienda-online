"use client";

import { useState, useCallback, useMemo, memo } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface DeleteProductButtonProps {
  productId: string;
}

function DeleteProductButton({
  productId,
}: DeleteProductButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  // Memoizar cliente de Supabase
  const supabase = useMemo(() => createClient(), []);

  // Memoizar handler de delete
  const handleDelete = useCallback(async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("productos")
        .delete()
        .eq("id", productId);

      if (error) {
        alert("Error al eliminar el producto: " + error.message);
        return;
      }

      router.refresh();
    } catch (err) {
      alert("Error al eliminar el producto");
    } finally {
      setLoading(false);
    }
  }, [productId, supabase, router]);

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="btn-danger text-sm"
    >
      {loading ? "Eliminando..." : "Eliminar"}
    </button>
  );
}

// Memoizar el componente
export default memo(DeleteProductButton);

