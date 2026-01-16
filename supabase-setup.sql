-- ============================================
-- Script de configuración de Supabase
-- ============================================

-- 1. Crear tabla usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'usuario')) DEFAULT 'usuario',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Crear tabla productos
CREATE TABLE IF NOT EXISTS productos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  foto TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Crear tabla posts
-- Nota: autor_id referencia auth.users(id), pero para hacer JOINs automáticos
-- con la tabla usuarios, se podría cambiar a REFERENCES usuarios(id)
-- ya que usuarios.id también referencia auth.users(id)
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  contenido TEXT NOT NULL,
  autor_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  fecha TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Habilitar RLS en todas las tablas
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- ============================================
-- POLÍTICAS PARA TABLA usuarios
-- ============================================

-- Permitir que los usuarios vean su propio registro
CREATE POLICY "Usuarios pueden ver su propio registro"
ON usuarios FOR SELECT
USING (auth.uid() = id);

-- Permitir que los usuarios actualicen su propio registro
CREATE POLICY "Usuarios pueden actualizar su propio registro"
ON usuarios FOR UPDATE
USING (auth.uid() = id);

-- Permitir inserción durante el registro (se ejecuta desde el cliente)
CREATE POLICY "Permitir inserción de usuarios"
ON usuarios FOR INSERT
WITH CHECK (auth.uid() = id);

-- ============================================
-- POLÍTICAS PARA TABLA productos
-- ============================================

-- Lectura pública de productos
CREATE POLICY "Productos públicos para lectura"
ON productos FOR SELECT
USING (true);

-- Solo admin puede insertar productos
CREATE POLICY "Solo admin puede crear productos"
ON productos FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM usuarios
    WHERE usuarios.id = auth.uid()
    AND usuarios.role = 'admin'
  )
);

-- Solo admin puede actualizar productos
CREATE POLICY "Solo admin puede actualizar productos"
ON productos FOR UPDATE
USING (
  EXISTS (
    SELECT 1 FROM usuarios
    WHERE usuarios.id = auth.uid()
    AND usuarios.role = 'admin'
  )
);

-- Solo admin puede eliminar productos
CREATE POLICY "Solo admin puede eliminar productos"
ON productos FOR DELETE
USING (
  EXISTS (
    SELECT 1 FROM usuarios
    WHERE usuarios.id = auth.uid()
    AND usuarios.role = 'admin'
  )
);

-- ============================================
-- POLÍTICAS PARA TABLA posts
-- ============================================

-- Lectura pública de posts
CREATE POLICY "Posts públicos para lectura"
ON posts FOR SELECT
USING (true);

-- Solo usuarios autenticados pueden crear posts
CREATE POLICY "Usuarios autenticados pueden crear posts"
ON posts FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

-- Solo el autor puede actualizar su post
CREATE POLICY "Autor puede actualizar su post"
ON posts FOR UPDATE
USING (auth.uid() = autor_id);

-- Solo el autor o admin puede eliminar posts
CREATE POLICY "Autor o admin puede eliminar posts"
ON posts FOR DELETE
USING (
  auth.uid() = autor_id
  OR EXISTS (
    SELECT 1 FROM usuarios
    WHERE usuarios.id = auth.uid()
    AND usuarios.role = 'admin'
  )
);

-- ============================================
-- FUNCIÓN PARA CREAR USUARIO AUTOMÁTICAMENTE
-- ============================================

-- Esta función se ejecuta automáticamente cuando se crea un usuario en auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.usuarios (id, email, role)
  VALUES (NEW.id, NEW.email, 'usuario');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger que se ejecuta después de insertar en auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- CONFIGURACIÓN DE STORAGE
-- ============================================

-- Nota: El bucket 'productos' debe crearse manualmente en el dashboard de Supabase
-- Configuración sugerida:
-- - Nombre: productos
-- - Público: Sí (para lectura)
-- - Política de almacenamiento: Solo admin puede subir

-- Política para permitir lectura pública de imágenes
-- (Ejecutar después de crear el bucket en el dashboard)
-- CREATE POLICY "Lectura pública de productos"
-- ON storage.objects FOR SELECT
-- USING (bucket_id = 'productos');

-- Política para permitir subida solo a admin
-- CREATE POLICY "Solo admin puede subir productos"
-- ON storage.objects FOR INSERT
-- WITH CHECK (
--   bucket_id = 'productos'
--   AND EXISTS (
--     SELECT 1 FROM usuarios
--     WHERE usuarios.id = auth.uid()
--     AND usuarios.role = 'admin'
--   )
-- );

-- ============================================
-- ÍNDICES PARA MEJOR RENDIMIENTO
-- ============================================

CREATE INDEX IF NOT EXISTS idx_productos_created_by ON productos(created_by);
CREATE INDEX IF NOT EXISTS idx_posts_autor_id ON posts(autor_id);
CREATE INDEX IF NOT EXISTS idx_posts_fecha ON posts(fecha DESC);
CREATE INDEX IF NOT EXISTS idx_usuarios_role ON usuarios(role);

