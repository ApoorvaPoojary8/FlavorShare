# FlavorShare Backend Starter

Backend starter files for FlavorShare using Next.js App Router, MongoDB Atlas, and Mongoose.

## Included
- MongoDB connection helper (`lib/mongodb.ts`)
- Recipe Mongoose model (`models/Recipe.ts`)
- Recipes API route (`app/api/recipes/route.ts`): GET/search/filter/pagination and POST/create
- `.env.example`

## Install dependencies in your Next.js app
```bash
npm install mongoose
```

## Setup
1. Copy `.env.example` to `.env.local`.
2. Set `MONGODB_URI` to your MongoDB Atlas connection string.
3. Ensure your project has the `@/*` alias configured (default Next.js setup).
4. Start the app with `npm run dev`.

## Endpoints
- `GET /api/recipes`
- `GET /api/recipes?search=paneer`
- `GET /api/recipes?category=Lunch&difficulty=Easy`
- `GET /api/recipes?page=2&limit=10`
- `POST /api/recipes` (JSON body with recipe fields)

Note: This is a development starter. Recipe creation is not yet authenticated; production use should add auth, validation, authorization, and stronger error handling.
