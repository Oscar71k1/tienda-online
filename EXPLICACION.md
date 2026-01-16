# Documentación del Sistema Empresarial

## Arquitectura del Proyecto

### Estructura de Carpetas

```
/app
  /login          - Página de inicio de sesión
  /registro       - Página de registro de usuarios
  /consulta       - Página pública para consultar productos
  /blog           - Blog público con posts
    /nuevo        - Crear nuevo post (requiere autenticación)
  /admin
    /productos    - Listado de productos (solo admin)
      /add        - Agregar producto (solo admin)
      /edit/[id]  - Editar producto (solo admin)
/components       - Componentes reutilizables
/lib
  /supabase       - Clientes de Supabase (server, client, middleware)
  /auth.ts        - Funciones de autenticación y autorización
/styles           - Estilos globales
```

### Tecnologías Utilizadas

- **Next.js 15**: Framework React con App Router
- **React 19**: Biblioteca de interfaz de usuario
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework de utilidades CSS
- **Supabase**: Backend como servicio (Auth, Database, Storage)

## Seguridad Implementada

### 1. Autenticación con Supabase Auth

El sistema utiliza Supabase Auth para manejar la autenticación de usuarios. No se manejan contraseñas manualmente; Supabase se encarga de:

- Hash de contraseñas (bcrypt)
- Tokens JWT para sesiones
- Refresh tokens automáticos
- Validación de email (opcional)

**Flujo de autenticación:**

1. Usuario se registra con email y contraseña
2. Supabase crea el usuario en `auth.users`
3. Se inserta un registro en la tabla `usuarios` con el rol por defecto "usuario"
4. Se genera un JWT que se almacena en cookies HTTP-only
5. El middleware de Next.js refresca la sesión en cada request

### 2. Row Level Security (RLS)

RLS es una característica de Supabase que permite definir políticas de seguridad a nivel de fila en las tablas de PostgreSQL.

**Políticas implementadas:**

#### Tabla `usuarios`
- **SELECT**: Solo el propio usuario puede ver su registro
- **UPDATE**: Solo el propio usuario puede actualizar su registro
- **INSERT**: Solo se puede insertar durante el registro (trigger)

#### Tabla `productos`
- **SELECT**: Público (cualquiera puede leer)
- **INSERT**: Solo usuarios con rol "admin"
- **UPDATE**: Solo usuarios con rol "admin"
- **DELETE**: Solo usuarios con rol "admin"

#### Tabla `posts`
- **SELECT**: Público (cualquiera puede leer)
- **INSERT**: Solo usuarios autenticados
- **UPDATE**: Solo el autor del post
- **DELETE**: Solo el autor del post o admin

### 3. Middleware de Next.js

El middleware intercepta todas las requests y:

1. Actualiza la sesión de Supabase
2. Refresca el JWT si es necesario
3. Mantiene las cookies sincronizadas

### 4. Validación en el Cliente

- Validación de formularios con HTML5 (required, type, etc.)
- Validación de contraseñas (mínimo 6 caracteres)
- Validación de tipos de archivo para imágenes

### 5. Protección de Rutas

- `requireAuth()`: Verifica que el usuario esté autenticado
- `requireAdmin()`: Verifica que el usuario sea admin
- Redirección automática si no se cumplen los requisitos

## Explicación de Supabase Auth

### Clientes de Supabase

El proyecto utiliza tres tipos de clientes:

1. **Cliente del servidor** (`lib/supabase/server.ts`):
   - Usado en Server Components y Server Actions
   - Accede a cookies del servidor
   - Maneja sesiones en el servidor

2. **Cliente del navegador** (`lib/supabase/client.ts`):
   - Usado en Client Components
   - Se ejecuta en el navegador
   - Para operaciones interactivas

3. **Cliente del middleware** (`lib/supabase/middleware.ts`):
   - Usado en `middleware.ts`
   - Actualiza sesiones en cada request
   - Mantiene la autenticación sincronizada

### Flujo de Sesión

1. Usuario inicia sesión → JWT se almacena en cookie
2. Cada request pasa por el middleware
3. Middleware verifica/refresca el JWT
4. Server Components pueden acceder al usuario con `getUser()`

## Explicación de RLS

### ¿Qué es RLS?

Row Level Security es una característica de PostgreSQL que permite definir políticas que controlan qué filas puede ver, insertar, actualizar o eliminar un usuario.

### Ventajas

- Seguridad a nivel de base de datos
- No se puede omitir desde la aplicación
- Políticas centralizadas
- Menos código de validación en la aplicación

### Cómo Funciona

1. Se activa RLS en la tabla: `ALTER TABLE productos ENABLE ROW LEVEL SECURITY;`
2. Se crean políticas: `CREATE POLICY ...`
3. Cada query se evalúa contra las políticas
4. Solo se devuelven las filas permitidas

### Ejemplo de Política

```sql
CREATE POLICY "Productos públicos"
ON productos FOR SELECT
USING (true);  -- Cualquiera puede leer
```

```sql
CREATE POLICY "Solo admin puede crear productos"
ON productos FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM usuarios
    WHERE usuarios.id = auth.uid()
    AND usuarios.role = 'admin'
  )
);
```

## Flujo Admin/Usuario

### Registro de Usuario

1. Usuario completa el formulario de registro
2. Se crea cuenta en `auth.users` (Supabase Auth)
3. Se inserta registro en `usuarios` con `role = 'usuario'`
4. Usuario puede iniciar sesión

### Asignación de Rol Admin

Para asignar el rol "admin" a un usuario:

1. Acceder al dashboard de Supabase
2. Ir a la tabla `usuarios`
3. Buscar el usuario por email
4. Actualizar el campo `role` a `'admin'`

O ejecutar SQL:

```sql
UPDATE usuarios
SET role = 'admin'
WHERE email = 'admin@ejemplo.com';
```

### Permisos por Rol

**Usuario regular:**
- Ver productos (página de consulta)
- Ver posts del blog
- Crear posts en el blog
- Editar/eliminar sus propios posts

**Admin:**
- Todas las capacidades de usuario regular
- Acceso a `/admin/productos`
- Crear, editar y eliminar productos
- Ver todos los productos en tabla de administración

## Diseño Profesional

### Sistema de Diseño

El proyecto utiliza un sistema de diseño consistente basado en:

1. **Paleta de colores:**
   - Primarios: Azules oscuros (#102a43 a #f0f4f8)
   - Neutrales: Grises (#171717 a #fafafa)
   - Estados: Rojo para acciones peligrosas

2. **Tipografía:**
   - Fuente: Inter (Google Fonts)
   - Pesos: 300, 400, 500, 600, 700
   - Tamaños consistentes con escala tipográfica

3. **Componentes reutilizables:**
   - `.btn-primary`: Botón principal
   - `.btn-secondary`: Botón secundario
   - `.btn-danger`: Botón de acción peligrosa
   - `.input-field`: Campos de formulario
   - `.card`: Contenedores con sombra
   - `.table-container`: Tablas estilizadas

4. **Espaciado:**
   - Sistema de espaciado de Tailwind (4px base)
   - Padding y margin consistentes
   - Separación clara entre secciones

5. **Estados interactivos:**
   - Hover: Transiciones suaves
   - Focus: Anillos de enfoque accesibles
   - Active: Feedback visual inmediato
   - Disabled: Estados deshabilitados claros

### Responsividad

- Mobile-first approach
- Breakpoints de Tailwind:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px

### Accesibilidad

- Contraste de colores adecuado
- Focus visible en elementos interactivos
- Labels asociados a inputs
- Navegación por teclado funcional

## Estructura de Base de Datos

### Tabla `usuarios`

```sql
CREATE TABLE usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'usuario')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Tabla `productos`

```sql
CREATE TABLE productos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  foto TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Tabla `posts`

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  contenido TEXT NOT NULL,
  autor_id UUID REFERENCES auth.users(id),
  fecha TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Storage de Supabase

### Bucket `productos`

- Almacena imágenes de productos
- Política: Público para lectura, solo admin para escritura
- Ruta: `productos/{filename}`

## Flujos de la Aplicación

### 1. Flujo de Registro

```
Usuario → /registro → Formulario → Supabase Auth.signUp()
→ Crear en tabla usuarios → Redirigir a /
```

### 2. Flujo de Login

```
Usuario → /login → Formulario → Supabase Auth.signInWithPassword()
→ JWT en cookies → Redirigir a /
```

### 3. Flujo de Crear Producto (Admin)

```
Admin → /admin/productos/add → Formulario → Subir imagen a Storage
→ Obtener URL pública → Insertar en productos → Redirigir a listado
```

### 4. Flujo de Crear Post

```
Usuario autenticado → /blog/nuevo → Formulario → Insertar en posts
→ Redirigir a /blog
```

## Consideraciones de Seguridad

1. **Nunca confiar solo en validación del cliente**: RLS protege en la BD
2. **Validar roles en el servidor**: `requireAdmin()` verifica en cada request
3. **Sanitizar inputs**: Supabase escapa automáticamente en queries
4. **HTTPS en producción**: Cookies JWT deben ser seguras
5. **Rate limiting**: Considerar implementar en producción

## Próximos Pasos Sugeridos

1. Implementar validación con Zod en formularios
2. Agregar paginación en listados
3. Implementar búsqueda y filtros
4. Agregar confirmación por email en registro
5. Implementar recuperación de contraseña
6. Agregar logs de auditoría
7. Implementar caché con React Query o SWR
8. Agregar tests unitarios y de integración

