"use client";

import { useState, useCallback, useMemo, memo } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  
  // Memoizar cliente de Supabase
  const supabase = useMemo(() => createClient(), []);

  // Memoizar handlers
  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }, []);

  const handleConfirmPasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setError("Error al crear el usuario. Por favor, intenta de nuevo.");
        setLoading(false);
            return;
          }

      // El trigger automáticamente crea el registro en usuarios
      // No necesitamos verificar ni crear manualmente
      // Si hay confirmación de email requerida, el usuario recibirá un email
      if (data.session) {
        // Usuario autenticado inmediatamente (sin confirmación de email)
        // Redirigir después de un breve delay para que el trigger se ejecute
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // Forzar recarga completa de la página para actualizar el Navbar
        window.location.href = "/";
      } else {
        // Usuario necesita confirmar email
        setError(
          "¡Cuenta creada! Por favor, revisa tu correo electrónico para confirmar tu cuenta antes de iniciar sesión."
        );
        setLoading(false);
      }
    } catch (err) {
      console.error("Error en registro:", err);
      setError("Error al registrar usuario. Por favor, intenta de nuevo.");
      setLoading(false);
    }
  }, [email, password, confirmPassword, supabase]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          required
          className="input-field"
          placeholder="tu@email.com"
        />
      </div>
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Contraseña
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          required
          className="input-field"
          placeholder="••••••••"
        />
      </div>
      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-neutral-700 mb-1"
        >
          Confirmar contraseña
        </label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={handleConfirmPasswordChange}
          required
          className="input-field"
          placeholder="••••••••"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full"
      >
        {loading ? "Creando cuenta..." : "Crear cuenta"}
      </button>
    </form>
  );
}

// Memoizar el componente
export default memo(RegisterForm);

