# AthleTrack

Plataforma SaaS multi-tenant de preparación física y seguimiento de deportistas para clubes amateur en Perú.

## Stack

- Next.js con App Router y TypeScript estricto
- Tailwind CSS y shadcn/ui
- Supabase para PostgreSQL, Auth, Storage y Row Level Security
- Deploy en Vercel

## Desarrollo local

1. Copia `.env.local.example` a `.env.local`.
2. Completa las variables de Supabase.
3. Instala dependencias con `npm install`.
4. Ejecuta el entorno local con `npm run dev`.

## Scripts

- `npm run dev`: inicia Next.js en desarrollo.
- `npm run build`: compila la aplicación.
- `npm run lint`: ejecuta ESLint.
- `npm run format`: aplica Prettier.
- `npm run format:check`: verifica formato.
