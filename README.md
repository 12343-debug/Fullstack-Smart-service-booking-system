# Smart Service Booking System

Full-stack home service booking app (MERN) with a Booking.com-inspired UI. Customers register, browse services, book slots, and track bookings. Admins manage services and booking status.

**Live (Vercel)**  
- Frontend: https://smart-service-beige.vercel.app  
- Backend API: https://smart-service-api-opal.vercel.app  

**GitHub:** https://github.com/12343-debug/Fullstack-Smart-service-booking-system

---

## Features

- Customer register / login with JWT session
- Admin register with **Admin Setup Key**
- Service catalog with search, filters, and booking
- Live slot availability (no double-booking)
- Booking track, edit, reschedule, cancel
- Admin dashboard: all bookings + status updates
- Admin service create / edit / delete
- Optional welcome email on registration
- Maps preview + directions for saved locations

---

## Tech stack

| Layer | Stack |
|------|--------|
| Frontend | React 19, Vite, MUI 7, React Router, Axios, Framer Motion |
| Backend | Node.js, Express 5, Mongoose, JWT, bcryptjs, Nodemailer |
| Database | MongoDB Atlas |
| Deploy | Vercel (frontend + API) |

---

## Quick start (local)

### Prerequisites
- Node.js 18+
- MongoDB Atlas URI (or local MongoDB)

### 1. Backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://USER:PASSWORD@CLUSTER/smart-service-booking?retryWrites=true&w=majority
JWT_SECRET=myjwtsecret123
ADMIN_SETUP_KEY=1234567
CLIENT_URLS=http://localhost:5173

EMAIL_SERVICE=gmail
EMAIL_USER=
EMAIL_PASS=
EMAIL_FROM_NAME=Smart Service Booking
```

Start API:

```bash
npm start
```

API runs at `http://localhost:5000`.

Seed sample services (optional):

```bash
node seedServices.js
```

### 2. Frontend

```bash
cd Frontend/smart-service-booking
npm install
```

Create `Frontend/smart-service-booking/.env` (optional for local):

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start UI:

```bash
npm run dev
```

Open `http://localhost:5173`.

---

## Admin setup key

To create an **admin** account from the UI:

1. Open **Admin** → Register (`/admin/register`)
2. Enter name, email, password
3. Enter the admin setup key:

```text
ADMIN_SETUP_KEY = 1234567
```

That value must match `ADMIN_SETUP_KEY` in `Backend/.env` (and on Vercel for production).

| Item | Value (demo) |
|------|----------------|
| Admin setup key | `1234567` |
| JWT secret (demo) | `myjwtsecret123` |
| Backend port | `5000` |
| Frontend port | `5173` |

> Change these secrets for any real/public deployment.

### Admin routes
- Login: `/admin/login`
- Register: `/admin/register` (needs setup key)
- Dashboard: `/admin`
- Services: `/admin/services`
- Add service: `/admin/add-service`

### Customer routes
- Home: `/home`
- Register / Login: `/register`, `/login`
- Services: `/services`
- My bookings: `/bookings`

---

## Password rules (register)

- Minimum **6** characters
- Must include at least **one number**
- Must include at least **one special character** (`!@#$%^&*`)

Example: `Test@123`

---

## Welcome email (optional)

After a user registers, the backend can send:

> Thank you for registering to Smart Service Booking System application. Enjoy the service!

In `Backend/.env` set either:

**Gmail App Password**
```env
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_16_char_app_password
```

**or Resend**
```env
RESEND_API_KEY=re_xxxx
EMAIL_FROM=onboarding@resend.dev
```

Restart the backend after changing email settings. Registration still works if email is not configured.

---

## Project structure

```text
Fullstack-Smart-service-booking-system/
├── Backend/
│   ├── index.js              # Express API
│   ├── db.js                 # Mongo connection
│   ├── sendEmail.js          # Welcome email helper
│   ├── models/               # User, Service, Booking
│   ├── middler/              # JWT + admin middleware
│   ├── utils/                # Validation helpers
│   ├── seedServices.js       # Seed catalog
│   ├── seedAdmin.js          # Seed admin via CLI
│   └── .env.example
├── Frontend/smart-service-booking/
│   ├── src/Pages/            # Home, Auth, Services, Bookings, Admin
│   ├── src/components/       # Nav, Footer, Maps, Routes
│   ├── src/services/         # API clients
│   └── vercel.json
├── docker-compose.yml
├── DEPLOYMENT.md
└── README.md
```

---

## Main API endpoints

| Method | Path | Access | Purpose |
|--------|------|--------|---------|
| POST | `/register` | Public | Register user/admin (`adminSetupKey` required for admin) |
| POST | `/login` | Public | Login, returns JWT |
| GET | `/services` | Public | List services |
| POST | `/add-service` | Admin | Create service |
| DELETE | `/services/:id` | Admin | Delete service |
| POST | `/book` | User | Create booking |
| GET | `/bookings` | User | Own bookings |
| GET | `/admin/bookings` | Admin | All bookings |
| PUT | `/bookings/:id` | Admin | Update status |
| PUT | `/bookings/edit/:id` | Owner | Edit contact/location |
| PUT | `/bookings/:id/reschedule` | Owner | Reschedule |
| PUT | `/bookings/:id/cancel` | Owner/Admin | Cancel |
| GET | `/available-slots?date=YYYY-MM-DD` | Public | Free slots |

---

## Booking status flow

`pending` → `confirmed` → `in_progress` → `completed`  
(or `cancelled` from pending/confirmed)

---

## Seed admin from CLI (optional)

```bash
cd Backend
npm run seed:admin -- "Admin Name" admin@example.com "Pass@123"
```

---

## Deploy (Vercel)

### Frontend project: `smart-service`
- Root: `Frontend/smart-service-booking`
- Env: `VITE_API_BASE_URL=https://smart-service-api-opal.vercel.app`

### Backend project: `smart-service-api`
- Root: `Backend`
- Env (required):
  - `MONGO_URI`
  - `JWT_SECRET`
  - `ADMIN_SETUP_KEY=1234567`
  - `CLIENT_URLS=https://smart-service-beige.vercel.app,http://localhost:5173`
- Env (optional): `EMAIL_USER`, `EMAIL_PASS` or `RESEND_API_KEY`

### MongoDB Atlas checklist
1. Network Access → allow `0.0.0.0/0` (for Vercel)
2. Database user password matches `MONGO_URI` / `MONGO_PASS` on Vercel

More notes: see `DEPLOYMENT.md`.

---

## Tests

```bash
cd Backend
npm test
```

---

## Demo checklist

1. Start backend + frontend  
2. Register a normal user at `/register`  
3. Book a service from `/services`  
4. Register admin at `/admin/register` with key **`1234567`**  
5. Open `/admin` and update booking status / manage services  

---

## License

Student / portfolio project — use and modify as needed.
