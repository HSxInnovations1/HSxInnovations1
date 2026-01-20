# HSxInnovations Portfolio

## Overview

A personal portfolio website for HSxInnovations, a freelance development service. The application is a full-stack TypeScript project featuring a React frontend with smooth animations, a contact form with email notifications, and PostgreSQL database storage. The site showcases services, projects, client reviews, and provides a contact mechanism for potential clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for scroll animations and entry effects
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript compiled with tsx
- **API Pattern**: REST endpoints defined in shared/routes.ts with Zod schemas for type-safe request/response validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Build**: esbuild for production bundling with selective dependency bundling

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: shared/schema.ts
- **Migrations**: Generated to ./migrations directory via drizzle-kit
- **Current Tables**: contact_messages (stores contact form submissions)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Drizzle table definitions and Zod insert schemas
- `routes.ts`: API route definitions with path, method, input/output schemas

### Development vs Production
- **Development**: Vite dev server with HMR, served through Express middleware
- **Production**: Static files built to dist/public, served via Express static middleware

## External Dependencies

### Email Service
- **Resend**: Email delivery for contact form notifications
- **Environment Variable**: RESEND_API_KEY (optional - form still saves to DB without it)
- **Sends to**: hsxinnovations@gmail.com

### Database
- **PostgreSQL**: Required, connection via DATABASE_URL environment variable
- **Session Store**: connect-pg-simple available for session management if needed

### Fonts
- Google Fonts: Space Grotesk (display), Inter (body), Fira Code, Geist Mono, Architects Daughter, DM Sans

### Replit-Specific
- @replit/vite-plugin-runtime-error-modal: Error overlay in development
- @replit/vite-plugin-cartographer: Development tooling
- @replit/vite-plugin-dev-banner: Development environment indicator