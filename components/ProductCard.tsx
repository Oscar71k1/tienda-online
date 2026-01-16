"use client";

import { useState, memo, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  id: string;
  nombre: string;
  precio: number;
  precioAnterior?: number;
  foto?: string | null;
  fotoSecundaria?: string | null;
  badge?: string;
  rating?: number;
  reviews?: number;
}

function ProductCard({
  id,
  nombre,
  precio,
  precioAnterior,
  foto,
  fotoSecundaria,
  badge = "Nuevo",
  rating = 4.5,
  reviews = 12,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Memoizar handlers para evitar re-creación en cada render
  const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite((prev) => !prev);
  }, []);

  const handleQuickViewClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = `/consulta`;
  }, []);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  // Memoizar valores calculados
  const formattedPrice = useMemo(
    () => precio?.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || "0.00",
    [precio]
  );

  const formattedOldPrice = useMemo(
    () => precioAnterior?.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    [precioAnterior]
  );

  // Memoizar estrellas para evitar re-creación
  const stars = useMemo(
    () => Array.from({ length: 5 }, (_, i) => (
      <svg key={i} viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    )),
    []
  );

  return (
    <div className="product-card-premium">
      {/* Badge */}
      {badge && (
        <div className="product-card-badge">{badge}</div>
      )}
      
      {/* Favoritos */}
      <button
        className={`product-card-favorite ${isFavorite ? "active" : ""}`}
        onClick={handleFavoriteClick}
        aria-label="Agregar a favoritos"
      >
        <svg
          viewBox="0 0 24 24"
          fill={isFavorite ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
      
      {/* Imagen Principal */}
      <div className="product-card-image-wrapper">
        <Link href={`/consulta`} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }}>
          {foto ? (
            <>
            <Image
              src={foto}
              alt={nombre}
              fill
              className="product-card-image"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              loading="lazy"
              onLoad={handleImageLoad}
              quality={85}
            />
            {fotoSecundaria && (
              <Image
                src={fotoSecundaria}
                alt={`${nombre} - Vista alternativa`}
                fill
                className="product-card-image-secondary"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                loading="lazy"
                quality={85}
              />
            )}
            </>
          ) : (
            <div className="product-card-image" style={{
              background: "linear-gradient(135deg, var(--color-gray-50) 0%, var(--color-gray-100) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              color: "var(--color-text-light)",
              fontFamily: "Nunito, sans-serif"
            }}>
              Sin imagen
            </div>
          )}
        </Link>
        
        {/* Light Reflection Effect */}
        <div className="product-card-light"></div>
        
        {/* Quick View Button */}
        <button
          className="product-card-quickview"
          onClick={handleQuickViewClick}
        >
          Vista Rápida
        </button>
      </div>
      
      {/* Contenido */}
      <div className="product-card-content">
        <h3 className="product-card-name">{nombre}</h3>
        
        <div className="product-card-price-wrapper">
          <span className="product-card-price">
            ${formattedPrice}
          </span>
          {precioAnterior && precioAnterior > precio && formattedOldPrice && (
            <span className="product-card-price-old">
              ${formattedOldPrice}
            </span>
          )}
        </div>
        
        <div className="product-card-rating">
          <div className="product-card-stars">
            {stars}
          </div>
          <span className="product-card-reviews">({reviews})</span>
        </div>
      </div>
    </div>
  );
}

// Memoizar el componente para evitar re-renders innecesarios
export default memo(ProductCard);
