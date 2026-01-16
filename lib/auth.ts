"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

/* ============================================================
   Obtener usuario autenticado
============================================================ */
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

/* ============================================================
   Obtener rol del usuario
============================================================ */
export async function getUserRole(): Promise<"admin" | "usuario" | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("usuarios")
    .select("role")
    .eq("id", user.id)
    .single();

  if (error || !data) return null;

  return data.role as "admin" | "usuario";
}

/* ============================================================
   Verificar autenticación
============================================================ */
export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) return redirect("/login");
  return user;
}

/* ============================================================
   Verificar ADMIN — Versión simple y robusta
============================================================ */
export async function requireAdmin() {
  const supabase = await createClient();

  // Obtener usuario directamente (getUser() es más confiable que getSession())
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  // Obtener rol de la base de datos
  const { data: rolData, error: rolError } = await supabase
    .from("usuarios")
    .select("role")
    .eq("id", user.id)
    .single();

  if (rolError || !rolData) {
    redirect("/login");
  }

  if (rolData.role !== "admin") {
    redirect("/");
  }

  return { user, role: "admin" as const };
}
