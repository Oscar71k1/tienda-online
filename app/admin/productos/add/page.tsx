import { requireAdmin } from "@/lib/auth";
import AddProductForm from "@/components/AddProductForm";

// Forzar que esta página no se cachee
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AddProductPage() {
  await requireAdmin();

  return (
    <div className="bg-neutral-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-neutral-900 mb-8">
          Agregar nuevo producto
        </h1>
        <div className="card">
          <AddProductForm />
        </div>
      </div>
    </div>
  );
}

