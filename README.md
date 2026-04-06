# Talent Lab Backend (Hono)

Mock backend extracted from frontend into a dedicated Hono service.

## Config without `.env`

Runtime settings are in `src/config.ts`.

## Endpoints

- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/students`
- `GET /api/students/:id`
- `PUT /api/students/:id`
- `POST /api/students` (training mode only with header `x-training-task: true`)

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run start
```

## Demo users

- Hunter: `hunter@talentlab.dev` / `hunter123`
- Student: `student@talentlab.dev` / `student123`
