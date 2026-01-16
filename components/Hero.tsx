import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-main">Descubre</span>
          <span className="hero-title-accent">Nuestros Productos</span>
        </h1>
        
        <p className="hero-subtitle">
          Explora nuestra selección de productos y mantente al día con las últimas 
          novedades en nuestro blog. Encuentra lo que buscas con calidad y estilo.
        </p>
        
        <div className="hero-cta-group">
          <Link href="/consulta" className="hero-cta-primary">
            Ver Productos
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
          <Link href="/blog" className="hero-cta-secondary">
            Ir al Blog
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
