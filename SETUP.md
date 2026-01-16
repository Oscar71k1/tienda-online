# Guía de Configuración Rápida

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Configurar Supabase

### 2.1 Crear Proyecto en Supabase

1. Ve a [https://supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Espera a que se complete la configuración (2-3 minutos)

### 2.2 Obtener Credenciales

1. En el dashboard de Supabase, ve a **Settings** > **API**
2. Copia los siguientes valores:
   - **Project URL**
   - **anon public** key (en la sección Project API keys)

### 2.3 Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

## Paso 3: Configurar Base de Datos

1. En el dashboard de Supabase, ve a **SQL Editor**
2. Haz clic en **New query**
3. Copia y pega todo el contenido del archivo `supabase-setup.sql`
4. Haz clic en **Run** (o presiona Ctrl+Enter)
5. Verifica que no haya errores

## Paso 4: Configurar Storage

1. En el dashboard de Supabase, ve a **Storage**
2. Haz clic en **Create a new bucket**
3. Configura:
   - **Name**: `productos`
   - **Public bucket**: ✅ Activado
4. Haz clic en **Create bucket**

### 4.1 Configurar Políticas de Storage (Opcional pero Recomendado)

1. Ve a **Storage** > **Policies** (o ejecuta en SQL Editor):

```sql
-- Permitir lectura pública
CREATE POLICY "Lectura pública de productos"
ON storage.objects FOR SELECT
USING (bucket_id = 'productos');

-- Permitir subida solo a admin
CREATE POLICY "Solo admin puede subir productos"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'productos'
  AND EXISTS (
    SELECT 1 FROM usuarios
    WHERE usuarios.id = auth.uid()
    AND usuarios.role = 'admin'
  )
);
```

## Paso 5: Ejecutar la Aplicación

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Paso 6: Crear Primer Usuario Admin

### 6.1 Registrarse en la Aplicación

1. Ve a `/registro`
2. Completa el formulario con tu email y contraseña
3. Inicia sesión en `/login`

### 6.2 Convertirse en Admin

1. En Supabase, ve a **SQL Editor**
2. Ejecuta este query (reemplaza el email):

```sql
UPDATE usuarios
SET role = 'admin'
WHERE email = 'tu_email@ejemplo.com';
```

3. Cierra sesión y vuelve a iniciar sesión en la aplicación
4. Ahora deberías ver el enlace "Administración" en el navbar

## Verificación

### ✅ Checklist

- [ ] Dependencias instaladas
- [ ] Variables de entorno configuradas
- [ ] Base de datos configurada (tablas y políticas)
- [ ] Bucket de storage creado
- [ ] Aplicación ejecutándose sin errores
- [ ] Usuario registrado
- [ ] Usuario convertido a admin
- [ ] Puedes acceder a `/admin/productos`

## Solución de Problemas

### Error: "Invalid API key"

- Verifica que las variables de entorno estén correctas
- Asegúrate de usar la key `anon public`, no la `service_role`

### Error: "relation does not exist"

- Ejecuta el script `supabase-setup.sql` completo
- Verifica que todas las tablas se hayan creado en **Table Editor**

### Error: "new row violates row-level security policy"

- Verifica que las políticas RLS estén creadas correctamente
- Revisa que el usuario tenga el rol correcto en la tabla `usuarios`

### No puedo subir imágenes

- Verifica que el bucket `productos` esté creado
- Verifica que el bucket sea público
- Revisa las políticas de storage

### No veo el enlace de Administración

- Verifica que tu usuario tenga `role = 'admin'` en la tabla `usuarios`
- Cierra sesión y vuelve a iniciar sesión
- Revisa la consola del navegador por errores

## Próximos Pasos

1. Personaliza los estilos en `app/globals.css`
2. Ajusta los colores en `tailwind.config.ts`
3. Agrega más funcionalidades según tus necesidades
4. Configura el dominio personalizado en producción

