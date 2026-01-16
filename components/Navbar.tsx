import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import NavbarClient from "./NavbarClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let role: "admin" | "usuario" | null = null;
  if (user) {
    try {
      const { data } = await supabase
        .from("usuarios")
        .select("role")
        .eq("id", user.id)
        .single();
      
      if (data) {
        role = data.role as "admin" | "usuario" | null;
      }
    } catch (err) {
      // Ignorar errores
    }
  }

  return <NavbarClient user={user} role={role} />;
}

