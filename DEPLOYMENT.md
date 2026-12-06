# Deployment

## Live URLs

- Frontend (`smart-service`): https://smart-service-beige.vercel.app
- Backend (`smart-service-api`): https://smart-service-api-opal.vercel.app

## Frontend on Vercel

- Root directory: `Frontend/smart-service-booking`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable:
  - `VITE_API_BASE_URL=https://smart-service-api-opal.vercel.app`

## Backend on Vercel

- Root directory: `Backend`
- Environment variables:
  - `MONGO_URI=...`
  - `JWT_SECRET=myjwtsecret123`
  - `ADMIN_SETUP_KEY=1234567`
  - `CLIENT_URLS=https://smart-service-beige.vercel.app,http://localhost:5173`
  - Optional: `EMAIL_USER`, `EMAIL_PASS` or `RESEND_API_KEY`

## Admin key

Use this when registering an admin at `/admin/register`:

```text
1234567
```

Must match `ADMIN_SETUP_KEY` in backend env.

## MongoDB Atlas

1. Network Access → Allow Access from Anywhere (`0.0.0.0/0`)
2. Keep database user credentials in sync with Vercel env vars
3. Redeploy backend after env changes

## Local still works

Frontend falls back to `http://localhost:5000` when `VITE_API_BASE_URL` is not set.
