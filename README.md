# PulseWorks — integrated MERN project

This workspace contains the supplied React frontend and Express/MongoDB backend, connected through the API client in `frontend/src/services/api.js`.

## Requirements
- Node.js 20.19 or newer (the supplied Mongoose 9 dependency requires it)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Configure the backend

Open a terminal in `backend/`:

```bash
npm install
```

Copy `.env.example` to `.env`, then edit the values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sri_eshwar
JWT_SECRET=use_a_long_random_secret_here
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Workspace Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=choose_a_strong_password
```

Create the first admin account:

```bash
npm run seed:admin
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Start the frontend

Open a second terminal in `frontend/`:

```bash
npm install
```

Copy `.env.example` to `.env` (the default URL is already correct), then run:

```bash
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

Sign in with the admin email and password you configured in `backend/.env`. Use the Users page to create regular users, then create and assign tasks.

## Integration details
- Axios uses `withCredentials: true` so the browser sends the HTTP-only login cookie.
- Backend CORS allows the frontend origin and credentials.
- `/api/v1/auth/me` checks the current session.
- Task status values are `pending`, `in-progress`, and `completed`.
- Admin-only user management and task creation/deletion routes are protected on the backend.
- The backend `.env` file is intentionally not included. Create it from `.env.example`; do not commit real credentials or JWT secrets.

## Troubleshooting
- If MongoDB connection fails, start MongoDB or update `MONGO_URI`.
- If browser requests are blocked by CORS, ensure `CLIENT_URL` exactly matches the frontend origin.
- If login says unauthorized, check that the admin seed command completed and that the credentials match.
- If you change the backend port, update `VITE_API_URL` in `frontend/.env`.
