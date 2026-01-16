import { createClient } from "@/lib/supabase/server";
import dynamic from "next/dynamic";

// Dynamic import para ProductCard (code splitting)
const ProductCard = dynamic(() => import("./ProductCard"), {
  ssr: true,
});

export default async function ProductGrid() {
  const supabase = await createClient();
  const { data: productos, error } = await supabase
    .from("productos")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(8);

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
              Error al cargar productos
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (!productos || productos.length === 0) {
    return (
      <section className="products-section">
        <div className="products-container">
          <div className="products-header">
            <h2 className="products-title">Productos Destacados</h2>
            <p className="products-subtitle">
              No hay productos disponibles en este momento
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
          <h2 className="products-title">Productos Destacados</h2>
          <p className="products-subtitle">
            Explora nuestra selección de productos más populares y destacados
          </p>
        </div>
        
        <div className="products-grid">
          {productos.map((producto, index) => (
            <ProductCard
              key={producto.id}
              id={producto.id}
              nombre={producto.nombre}
              precio={producto.precio}
              precioAnterior={producto.precio ? producto.precio * 1.2 : undefined}
              foto={producto.foto}
              badge={index < 3 ? "Destacado" : undefined}
              rating={4.5}
              reviews={Math.floor(Math.random() * 50) + 10}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
