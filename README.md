# SmartChef

SmartChef is a full-stack-ready Next.js MVP that recommends recipes based on the ingredients a user has and the kitchen equipment available to them.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase/PostgreSQL-ready data layer
- Local mock recipe data for the MVP

## MVP Routes

- `/` - Home page
- `/pantry` - Add and remove pantry ingredients
- `/equipment` - Toggle available kitchen equipment
- `/recipes` - View recipe cards ranked by pantry match and filtered by equipment

## Project Structure

- `app/` - Next.js routes and global layout
- `components/` - Reusable React UI and state provider
- `data/` - Mock recipes and equipment options
- `lib/` - Matching logic and Supabase client placeholder
- `types/` - Shared TypeScript interfaces
- `supabase/` - Starter PostgreSQL schema

## Getting Started

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Supabase Setup

Create `.env.local` when you are ready to connect persistence:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

The current MVP intentionally uses local React state and `data/mockRecipes.ts` instead of external recipe APIs.
