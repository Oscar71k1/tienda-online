import { createClient } from "@/lib/supabase/server";
import dynamic from "next/dynamic";

// Dynamic import para ProductCard (code splitting)
const ProductCard = dynamic(() => import("@/components/ProductCard"), {
  ssr: true,
});

export default async function ConsultaPage() {
  const supabase = await createClient();
  const { data: productos, error } = await supabase
    .from("productos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <section className="products-section">
        <div className="products-container">
          <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
            <p style={{ 
              color: "var(--color-text-light)",
              fontFamily: "Inter, sans-serif",
              fontSize: "1.1rem"
            }}>
              Error al cargar productos: {error.message}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="products-section">
      <div className="products-container">
        <div className="products-header animate-fade-in-up">
          <h1 className="products-title">Todos los Productos</h1>
          <p className="products-subtitle">
            Explora nuestra completa colección de productos disponibles
          </p>
        </div>

        {productos && productos.length > 0 ? (
          <div className="products-grid">
            {productos.map((producto, index) => (
              <ProductCard
                key={producto.id}
                id={producto.id}
                nombre={producto.nombre}
                precio={producto.precio}
                precioAnterior={producto.precio ? producto.precio * 1.15 : undefined}
                foto={producto.foto}
                badge={index < 4 ? "Popular" : undefined}
                rating={4 + Math.random() * 0.5}
                reviews={Math.floor(Math.random() * 50) + 10}
              />
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: "center",
            padding: "4rem 2rem",
            background: "var(--color-gray-50)",
            borderRadius: "var(--radius-lg)",
            marginTop: "2rem"
          }}>
            <p style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "1.1rem",
              color: "var(--color-text-medium)"
            }}>
              No hay productos disponibles en este momento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

