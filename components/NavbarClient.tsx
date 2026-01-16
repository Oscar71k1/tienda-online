"use client";

import Link from "next/link";
import { useEffect, useState, useCallback, useMemo, memo } from "react";
import { useRouter } from "next/navigation";

interface NavbarClientProps {
  user: any;
  role: "admin" | "usuario" | null;
}

function NavbarClient({ user, role }: NavbarClientProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  // Memoizar handler de scroll
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    let ticking = false;
    
    const throttledScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledScroll);
  }, [handleScroll]);

  // Memoizar handler de sign out
  const handleSignOut = useCallback(async () => {
    await fetch("/api/auth/signout", { method: "POST" });
    router.refresh();
    window.location.href = "/";
  }, [router]);

  // Memoizar handler de toggle mobile menu
  const handleMobileMenuToggle = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  // Memoizar valores calculados
  const userInitial = useMemo(
    () => user?.email?.charAt(0).toUpperCase() || "U",
    [user?.email]
  );

  const userName = useMemo(
    () => user?.email?.split("@")[0] || "Usuario",
    [user?.email]
  );

  return (
    <nav className={`navbar-premium ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-left">
          <Link href="/" className="navbar-logo">
            Mi Tienda
          </Link>
          
          <ul className="navbar-menu">
            <li className="navbar-menu-item">
              <Link href="/consulta" className="navbar-menu-link">
                Productos
              </Link>
            </li>
            <li className="navbar-menu-item">
              <Link href="/blog" className="navbar-menu-link">
                Blog
              </Link>
            </li>
            {user && (
              <li className="navbar-menu-item">
                <Link href="/blog/nuevo" className="navbar-menu-link">
                  Crear post
                </Link>
              </li>
            )}
            {role === "admin" && (
              <li className="navbar-menu-item">
                <Link href="/admin/productos" className="navbar-menu-link">
                  Administración
                </Link>
              </li>
            )}
          </ul>
        </div>
        
        <div className="navbar-right">
          {user ? (
            <>
              <div className="navbar-user">
                <div className="navbar-user-avatar">
                  {userInitial}
                </div>
                <div className="navbar-user-info">
                  <div className="navbar-user-name">
                    {userName}
                  </div>
                  {role && (
                    <div className="navbar-user-role">{role}</div>
                  )}
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="navbar-btn navbar-btn-secondary"
              >
                Salir
              </button>
            </>
          ) : (
            <div className="navbar-actions">
              <Link href="/login" className="navbar-btn navbar-btn-secondary">
                Entrar
              </Link>
              <Link href="/registro" className="navbar-btn navbar-btn-primary">
                Registro
              </Link>
            </div>
          )}
          
          <button
            className="navbar-mobile-toggle"
            onClick={handleMobileMenuToggle}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

// Memoizar el componente
export default memo(NavbarClient);