# MOKSHA - Furniture E-commerce Platform

## Overview

MOKSHA is a full-stack furniture e-commerce website built with a React frontend and Express.js backend. It features a public-facing storefront where customers can browse and view furniture products, and a JWT-authenticated admin panel for managing products (CRUD operations). The app uses PostgreSQL with Drizzle ORM for data persistence, Zustand for client-side state management, and shadcn/ui components for the UI.

The brand name appears as both "MOKSHA" and "AURA"/"LUXE" in different component files — there are duplicate page/component files (e.g., `Home.tsx` and `home.tsx`, `Navbar.tsx` and `navbar.tsx`) indicating an iterative development process. The capitalized versions (e.g., `Home.tsx`, `Navbar.tsx`) appear to be the actively used ones based on `App.tsx` imports.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built with Vite
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: Zustand with `persist` middleware for auth tokens and cart data stored in localStorage
- **Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui (new-york style) with Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming (warm furniture-brand palette with DM Sans + Playfair Display fonts)
- **Forms**: React Hook Form with Zod resolvers for validation

**Key pages**: Home, Products (with category filtering/search), Product Details, Contact, About, FAQ, Login (admin only), Admin Dashboard

**Authentication flow**: JWT tokens stored in Zustand (persisted to localStorage). The `Authorization: Bearer <token>` header is injected into protected API calls via `getAuthHeaders()` helper. No session cookies are used.

**Price handling**: Prices are stored as integers (cents) in the database. The frontend converts cents to display currency (INR) using `formatPrice()` and should convert dollars/rupees to cents on form submission.

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript, executed via tsx
- **API Pattern**: RESTful JSON API under `/api/*` prefix
- **Authentication**: JWT-based with `jsonwebtoken` package. Passwords hashed with `bcrypt`
- **Middleware**: `authenticateJWT` for token verification, `requireAdmin` for admin-only routes
- **Database**: PostgreSQL via `node-postgres` (pg) pool
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Build**: Custom build script using esbuild for server + Vite for client, outputs to `dist/`

### Database Schema (PostgreSQL via Drizzle)
Three tables defined in `shared/schema.ts`:

1. **users** - `id` (serial PK), `name`, `email` (unique), `password` (hashed), `role` (default "user", can be "admin")
2. **products** - `id` (serial PK), `name`, `category`, `size`, `price` (integer, cents), `description`, `image` (URL), `createdAt`
3. **contacts** - `id` (serial PK), `name`, `email`, `message`, `createdAt`

Zod schemas are auto-generated from Drizzle tables via `drizzle-zod` for validation on both client and server.

### API Structure
Defined in `shared/routes.ts` with typed route definitions:

- `POST /api/auth/login` — Admin login, returns JWT token + user object
- `GET /api/products` — List all products (public)
- `GET /api/products/:id` — Get single product (public)
- `POST /api/products` — Create product (admin, JWT required)
- `PUT /api/products/:id` — Update product (admin, JWT required)
- `DELETE /api/products/:id` — Delete product (admin, JWT required)
- `GET /api/contacts` — List contacts (admin, JWT required)
- `POST /api/contacts` — Submit contact form (public)

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts` — Drizzle table definitions, Zod validation schemas, TypeScript types
- `routes.ts` — API route definitions with method, path, input/output schemas

### Storage Layer
`server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation. The database seeds an admin user and sample products on startup.

### Development vs Production
- **Dev**: Vite dev server with HMR proxied through Express, uses `tsx` for TypeScript execution
- **Prod**: Client built with Vite to `dist/public/`, server bundled with esbuild to `dist/index.cjs`, served as static files

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, connected via `DATABASE_URL` environment variable
- **Drizzle ORM** — Schema management and queries
- **Drizzle Kit** — Database migrations (`npm run db:push`)

### Environment Variables Required
- `DATABASE_URL` — PostgreSQL connection string (required)
- `SESSION_SECRET` — Used as JWT signing secret (falls back to hardcoded default if not set)

### Key NPM Packages
- `express` — HTTP server
- `jsonwebtoken` — JWT token creation/verification
- `bcrypt` — Password hashing
- `pg` / `connect-pg-simple` — PostgreSQL client
- `drizzle-orm` / `drizzle-zod` — ORM and schema-to-Zod generation
- `zustand` — Client state management
- `@tanstack/react-query` — Server state/caching
- `wouter` — Client-side routing
- `react-hook-form` / `@hookform/resolvers` — Form handling
- `zod` — Runtime validation (shared between client/server)
- shadcn/ui ecosystem (Radix UI primitives, Tailwind CSS, class-variance-authority, lucide-react icons)

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` — Runtime error overlay in dev
- `@replit/vite-plugin-cartographer` — Dev tooling (dev only)
- `@replit/vite-plugin-dev-banner` — Dev banner (dev only)