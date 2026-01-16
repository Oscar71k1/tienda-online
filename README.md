# Sistema Empresarial - Next.js 15

Sistema profesional de gestión desarrollado con Next.js 15, React 19, Tailwind CSS y Supabase.

## Características

- Autenticación con Supabase Auth
- Sistema de roles (admin/usuario)
- CRUD de productos (solo admin)
- Sistema de blog público
- Diseño profesional y minimalista
- Row Level Security (RLS) implementado
- Storage para imágenes de productos

## Requisitos Previos

- Node.js 18+ instalado
- Cuenta de Supabase (gratuita)
- npm o yarn

## Instalación

### 1. Clonar e instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Crea un nuevo proyecto en [Supabase](https://supabase.com)
2. Ve a Settings > API y copia:
   - `URL` del proyecto
   - `anon public` key

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
```

### 4. Configurar la base de datos

1. Ve al SQL Editor en Supabase
2. Ejecuta el contenido del archivo `supabase-setup.sql`
3. Esto creará las tablas y políticas RLS necesarias

### 5. Configurar Storage

1. Ve a Storage en el dashboard de Supabase
2. Crea un nuevo bucket llamado `productos`
3. Configura como público (para lectura)
4. Opcional: Configura políticas de almacenamiento desde el SQL Editor (ver comentarios en `supabase-setup.sql`)

### 6. Crear primer usuario admin

Después de registrarte en la aplicación, ejecuta este SQL en Supabase para convertirte en admin:

```sql
UPDATE usuarios
SET role = 'admin'
WHERE email = 'tu_email@ejemplo.com';
```

## Ejecutar el proyecto

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Producción

```bash
npm run build
npm start
```

## Estructura del Proyecto

```
/app
  /login          - Página de inicio de sesión
  /registro       - Página de registro
  /consulta       - Consulta pública de productos
  /blog           - Blog público
  /admin          - Panel de administración
/components       - Componentes reutilizables
/lib              - Utilidades y clientes de Supabase
```

## Funcionalidades

### Páginas Públicas

- **Inicio** (`/`): Página de bienvenida con enlaces
- **Consulta** (`/consulta`): Listado público de productos
- **Blog** (`/blog`): Listado público de posts

### Autenticación

- **Login** (`/login`): Iniciar sesión
- **Registro** (`/registro`): Crear nueva cuenta

### Funcionalidades de Usuario

- Crear posts en el blog
- Editar/eliminar sus propios posts

### Funcionalidades de Admin

- Ver listado de productos en tabla
- Agregar productos con imagen
- Editar productos
- Eliminar productos

## Tecnologías

- **Next.js 15**: Framework React con App Router
- **React 19**: Biblioteca de UI
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Estilos utilitarios
- **Supabase**: Backend (Auth, Database, Storage)

## Seguridad

- Row Level Security (RLS) en todas las tablas
- Autenticación con JWT
- Validación de roles en servidor
- Middleware de Next.js para sesiones
- Políticas de acceso bien definidas

## Documentación

Para más detalles sobre la arquitectura, seguridad y diseño, consulta el archivo `EXPLICACION.md`.

## Licencia

Este proyecto es de uso privado.

