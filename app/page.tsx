import dynamic from "next/dynamic";

// Dynamic imports para code splitting
const Hero = dynamic(() => import("@/components/Hero"), {
  loading: () => <div style={{ minHeight: "100vh", background: "#0A1A2F" }} />,
  ssr: true,
});

const ProductGrid = dynamic(() => import("@/components/ProductGrid"), {
  loading: () => (
    <section className="products-section">
      <div className="products-container">
        <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
          <p style={{ color: "var(--color-text-light)", fontFamily: "Inter, sans-serif" }}>
            Cargando productos...
          </p>
        </div>
      </div>
    </section>
  ),
  ssr: true,
});

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductGrid />
    </main>
  );
}

