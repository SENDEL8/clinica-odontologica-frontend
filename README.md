# 🏥 Sistema de Gestión Clínica - Frontend

Frontend de la plataforma de gestión integral para clínicas odontológicas, construido con React, TypeScript y Vite.

## 🚀 Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server (HMR)
- **Tailwind CSS** - Styling
- **TanStack Query (React Query)** - Data fetching & caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **Zustand** - State management
- **Lucide React** - Icon library

## 📋 Requisitos

- Node.js 16+
- npm o yarn

## ⚙️ Instalación

```bash
# Instalar dependencias
npm install

# Crear archivo .env (opcional, por defecto usa localhost:3000)
# VITE_API_BASE_URL=http://localhost:3000/api/v1
```

## 🏃 Comandos Disponibles

```bash
# Desarrollo (inicia en http://localhost:5173)
npm run dev

# Build para producción
npm run build

# Vista previa de build
npm run preview

# Lint
npm run lint
```

## 📁 Estructura del Proyecto

```
src/
├── api/              # Configuración de cliente HTTP (Axios)
├── core/             # Lógica central (auth, RBAC, routing)
│   ├── auth/         # Store de autenticación y JWT
│   ├── layout/       # Layouts globales
│   ├── rbac/         # Control de acceso basado en roles
│   └── routing/      # Configuración de rutas
├── modules/          # Features de la aplicación (feature-based)
│   ├── auth/         # Módulo de autenticación
│   └── [otros]/      # Otros módulos funcionales
├── shared/           # Componentes y utilidades reutilizables
│   ├── components/   # Componentes UI compartidos
│   ├── hooks/        # Custom hooks
│   └── utils/        # Utilidades
├── router/           # Configuración de rutas principales
├── App.tsx           # Componente raíz
└── main.tsx          # Punto de entrada
```

## 🔐 Autenticación

- JWT con access y refresh tokens
- Store centralizado con Zustand
- Persistencia en localStorage
- Refresh automático de tokens
- Guard de rutas con React Router

## 🎨 Componentes Reutilizables

Los componentes UI compartidos están en `src/shared/components/ui/` y son utilizados en los módulos específicos.

## 🔗 Conexión con Backend

- **Base URL**: `http://localhost:3000/api/v1` (configurable)
- **CORS**: Habilitado en desarrollo
- **Headers**: `Content-Type`, `Authorization`

Ver `src/api/api-client.ts` para configuración de Axios.

## 🧪 Desarrollo

1. Asegúrate que el backend esté corriendo en `http://localhost:3000`
2. Inicia el frontend: `npm run dev`
3. Abre `http://localhost:5173` en el navegador
4. Usa las credenciales de prueba para iniciar sesión

## 📦 Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```
VITE_API_BASE_URL=http://localhost:3000/api/v1
```
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
