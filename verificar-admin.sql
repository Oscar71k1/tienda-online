-- ============================================
-- Script para verificar y actualizar rol de admin
-- ============================================
-- Ejecuta este script en el SQL Editor de Supabase

-- 1. Ver todos los usuarios y sus roles
SELECT id, email, role, created_at 
FROM usuarios 
ORDER BY created_at DESC;

-- 2. Verificar un usuario específico por email
-- Reemplaza 'tu-email@ejemplo.com' con tu email real
SELECT id, email, role 
FROM usuarios 
WHERE email = 'tu-email@ejemplo.com';

-- 3. Actualizar un usuario a admin
-- Reemplaza 'tu-email@ejemplo.com' con tu email real
UPDATE usuarios 
SET role = 'admin' 
WHERE email = 'tu-email@ejemplo.com';

-- 4. Verificar que se actualizó correctamente
SELECT id, email, role 
FROM usuarios 
WHERE email = 'tu-email@ejemplo.com';

-- 5. Si necesitas verificar qué usuario está autenticado actualmente
-- (Esto solo funciona en el contexto de una sesión autenticada)
-- SELECT auth.uid() as current_user_id;
