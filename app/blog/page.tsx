import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";

export default async function BlogPage() {
  const supabase = await createClient();
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .order("fecha", { ascending: false });

  const user = await getCurrentUser();

  // Obtener los emails de los autores si hay posts
  let authorEmails: Record<string, string> = {};
  if (posts && posts.length > 0) {
    const authorIds = [...new Set(posts.map((post) => post.autor_id).filter(Boolean))];
    if (authorIds.length > 0) {
      const { data: usuarios } = await supabase
        .from("usuarios")
        .select("id, email")
        .in("id", authorIds);
      
      if (usuarios) {
        authorEmails = usuarios.reduce((acc, usuario) => {
          acc[usuario.id] = usuario.email;
          return acc;
        }, {} as Record<string, string>);
      }
    }
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="card">
          <p className="text-red-600">Error al cargar posts: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-[calc(100vh-8rem)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Blog</h1>
          {user && (
            <Link href="/blog/nuevo" className="btn-primary">
              Nuevo post
            </Link>
          )}
        </div>

        {posts && posts.length > 0 ? (
          <div className="space-y-6">
            {posts.map((post) => (
              <article key={post.id} className="card">
                <h2 className="text-2xl font-semibold text-neutral-900 mb-3">
                  {post.titulo}
                </h2>
                <div className="text-sm text-neutral-500 mb-4">
                  Por {post.autor_id ? (authorEmails[post.autor_id] || "Usuario") : "Usuario"} •{" "}
                  {post.fecha
                    ? new Date(post.fecha).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Sin fecha"}
                </div>
                <div className="prose prose-neutral max-w-none">
                  <p className="text-neutral-700 whitespace-pre-wrap">
                    {post.contenido}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card">
            <p className="text-neutral-600 text-center">
              No hay posts disponibles. {user && "Crea el primer post."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

