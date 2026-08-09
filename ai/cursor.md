# Cursor AI Guidelines

This file provides context and instructions for Cursor when working on this project.

## Project Overview

A **Node.js** project built with **TypeScript** and **Next.js** (App Router).

### Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Language | TypeScript |
| Framework | Next.js |
| Package Manager | npm |

## Coding Standards

- Use TypeScript strictly — avoid `any`; prefer explicit types and interfaces
- Use functional React components with hooks
- Follow Next.js App Router conventions (`app/` directory, Server/Client Components)
- Keep server logic in Server Components or API routes; mark Client Components with `"use client"`
- Write clear, maintainable code and keep changes focused and minimal
- Add comments only for non-obvious logic

## File Structure

```
app/              # Next.js App Router pages and layouts
  layout.tsx      # Root layout
  page.tsx        # Home page
  api/            # API routes
components/       # Reusable React components
lib/              # Utility functions and shared logic
types/            # TypeScript type definitions
public/           # Static assets
```

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start development server (http://localhost:3000)
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

## Notes for AI

- Prefer editing existing files over creating new ones unless necessary
- Follow Next.js and TypeScript best practices for this stack
- Do not commit changes unless explicitly asked
- Ask before making large architectural changes
