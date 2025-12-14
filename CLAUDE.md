# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server on port 3000
pnpm build        # Build for production
pnpm test         # Run tests with Vitest
pnpm test <file>  # Run a single test file

# Linting/Formatting (Ultracite/Biome)
pnpx ultracite fix    # Auto-fix formatting and lint issues
pnpx ultracite check  # Check for issues without fixing
```

## Architecture

This is a **TanStack Start** application with SSR capabilities, using file-based routing and React Query for data fetching.

### Key Technologies
- **TanStack Start** - Full-stack React framework with SSR (built on Vite + Nitro)
- **TanStack Router** - File-based routing in `src/routes/`
- **TanStack Query** - Server state management, integrated with SSR
- **TanStack Form** - Form handling with Zod validation
- **Tailwind CSS v4** - Styling via Vite plugin
- **shadcn/ui** - Component library (new-york style, lucide icons)

### Project Structure
- `src/routes/` - File-based routes (TanStack Router auto-generates `routeTree.gen.ts`)
- `src/routes/__root.tsx` - Root layout with HTML shell and devtools
- `src/components/ui/` - shadcn/ui components
- `src/integrations/tanstack-query/` - Query client setup with SSR integration
- `src/router.tsx` - Router factory with Query client context

### Routing Patterns
- Routes are `.tsx` files in `src/routes/`
- Nested routes use dot notation: `demo/form.simple.tsx` → `/demo/form/simple`
- API routes use `.ts` extension: `demo/api.names.ts`
- Route files export a `Route` constant created with `createFileRoute()`

### Path Aliases
Use `@/*` to import from `src/*`:
```tsx
import { Button } from "@/components/ui/button"
```
