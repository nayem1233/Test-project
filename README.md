# test-project

A Node.js web application built with **TypeScript** and **Next.js** (App Router).

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Language | TypeScript |
| Framework | Next.js |
| Package Manager | npm |

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

## Getting Started

1. Clone the repository:

```bash
git clone <repository-url>
cd test-project
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root (if needed):

```bash
cp .env.example .env
```

4. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/              # Next.js App Router pages and layouts
  layout.tsx      # Root layout
  page.tsx        # Home page
  api/            # API routes
components/       # Reusable React components
lib/              # Utility functions and shared logic
types/            # TypeScript type definitions
public/           # Static assets
ai/               # Cursor AI guidelines
```

## License

ISC
