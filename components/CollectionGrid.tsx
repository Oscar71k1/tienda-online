import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    id: 1,
    title: "Categoría Principal",
    subtitle: "Productos destacados",
    image: "/api/placeholder/400/500",
    href: "/consulta",
  },
  {
    id: 2,
    title: "Nuevos Lanzamientos",
    subtitle: "Últimas novedades",
    image: "/api/placeholder/400/500",
    href: "/consulta",
  },
  {
    id: 3,
    title: "Ofertas Especiales",
    subtitle: "Precios especiales",
    image: "/api/placeholder/400/500",
    href: "/consulta",
  },
];

export default function CollectionGrid() {
  return (
    <section className="collections-section">
      <div className="collections-container">
        <div className="collections-header animate-fade-in-up">
          <h2 className="collections-title">Categorías Destacadas</h2>
          <p className="collections-subtitle">
            Explora nuestras categorías principales y encuentra lo que buscas
          </p>
        </div>
        
        <div className="collections-grid">
          {collections.map((collection, index) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="collection-banner animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="collection-banner-image">
                <div style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-gray-100) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "3rem",
                  color: "var(--color-text-light)"
                }}>
                  📦
                </div>
              </div>
              <div className="collection-banner-overlay"></div>
              <div className="collection-banner-content">
                <h3 className="collection-banner-title">{collection.title}</h3>
                <p className="collection-banner-subtitle">{collection.subtitle}</p>
                <span className="collection-banner-link">
                  Ver Colección
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
