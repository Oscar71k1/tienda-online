import { requireAuth } from "@/lib/auth";
import { redirect } from "next/navigation";
import NewPostForm from "@/components/NewPostForm";

export default async function NewPostPage() {
  const user = await requireAuth();

  return (
    <div className="bg-neutral-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-neutral-900 mb-8">
          Crear nuevo post
        </h1>
        <div className="card">
          <NewPostForm userId={user.id} />
        </div>
      </div>
    </div>
  );
}

