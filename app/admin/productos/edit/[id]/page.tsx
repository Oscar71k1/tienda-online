import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import EditProductForm from "@/components/EditProductForm";

// Forzar que esta página no se cachee
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const supabase = await createClient();
  const { data: producto, error } = await supabase
    .from("productos")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !producto) {
    notFound();
  }

  return (
    <div className="bg-neutral-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-neutral-900 mb-8">
          Editar producto
        </h1>
        <div className="card">
          <EditProductForm producto={producto} />
        </div>
      </div>
    </div>
  );
}

