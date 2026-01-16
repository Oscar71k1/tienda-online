import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import DeleteProductButton from "@/components/DeleteProductButton";

// Forzar que esta página no se cachee
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminProductosPage() {
  const { user, role } = await requireAdmin();
  const supabase = await createClient();
  const { data: productos, error } = await supabase
    .from("productos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card">
          <p className="text-red-600">Error al cargar productos: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">
            Administración de Productos
          </h1>
          <Link href="/admin/productos/add" className="btn-primary">
            Agregar producto
          </Link>
        </div>

        {productos && productos.length > 0 ? (
          <div className="table-container">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Foto</th>
                  <th className="table-header">Nombre</th>
                  <th className="table-header">Precio</th>
                  <th className="table-header">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((producto) => (
                  <tr key={producto.id}>
                    <td className="table-cell">
                      {producto.foto ? (
                        <div className="w-16 h-16 relative bg-neutral-100 rounded overflow-hidden">
                          <img
                            src={producto.foto}
                            alt={producto.nombre}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <span className="text-neutral-400 text-sm">Sin foto</span>
                      )}
                    </td>
                    <td className="table-cell font-medium text-neutral-900">
                      {producto.nombre}
                    </td>
                    <td className="table-cell">
                      ${producto.precio?.toLocaleString() || "0"}
                    </td>
                    <td className="table-cell">
                      <div className="flex space-x-2">
                        <Link
                          href={`/admin/productos/edit/${producto.id}`}
                          className="btn-secondary text-sm"
                        >
                          Editar
                        </Link>
                        <DeleteProductButton productId={producto.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card">
            <p className="text-neutral-600 text-center mb-4">
              No hay productos registrados.
            </p>
            <Link href="/admin/productos/add" className="btn-primary inline-block">
              Agregar primer producto
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

