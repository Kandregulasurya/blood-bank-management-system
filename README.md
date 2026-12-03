# 🩸 Blood Bank Management System (BBMS)

A full-stack **MERN** (MongoDB, Express, React, Node.js) web application that connects **donors**, **hospitals**, **blood labs**, and **administrators** on one platform to manage blood donations, blood stock, hospital requests, and facility verification.

> BBMS replaces paper registers, phone calls, and scattered spreadsheets with a single, secure, role-based digital workflow.

---

## 📖 Table of Contents

- [Why BBMS?](#-why-bbms)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Environment Variables](#-environment-variables)
- [Create the Admin Account](#-create-the-admin-account)
- [Running the App](#-running-the-app)
- [Deployment (Render + GitHub)](#-deployment-render--github)
- [User Roles & Workflows](#-user-roles--workflows)
- [API Reference](#-api-reference)
- [Database Models](#-database-models)
- [Security](#-security)
- [Troubleshooting](#-troubleshooting)
- [Roadmap / Known Limitations](#-roadmap--known-limitations)
- [License](#-license)

---

## 💡 Why BBMS?

Manual blood bank management causes real problems:

- ❌ No real-time visibility of available blood
- ❌ Delays during emergencies
- ❌ Duplicate records and data-entry errors
- ❌ No easy way to track donors, donations, or expiry dates
- ❌ Weak records for facility approvals and stock movement

**BBMS solves this** with:

- ✅ Real-time blood inventory per hospital/lab
- ✅ Donor registration, eligibility, and donation history
- ✅ Hospital blood requests with status tracking
- ✅ Blood donation camps
- ✅ Admin approval for hospitals and labs
- ✅ Secure JWT authentication with role-based access

---

## ✨ Features

### 🧑‍🦱 Donor Portal

- Register and log in securely
- View and edit personal profile
- Check 90-day donation eligibility
- View total donations and full donation history
- Browse upcoming donation camps
- Search and filter camps by title, location, or status

### 🏥 Hospital Portal

- Dashboard with blood stock and request summary
- Create blood requests to approved blood labs
- Track request history and status
- Search the donor directory
- Log donor contact attempts
- View hospital blood inventory

### 🧪 Blood Lab Portal

- Dashboard with camps, donors, and stock statistics
- Create, update, and manage blood camps
- Add, remove, and view blood stock
- Review and update hospital requests
- Search donors and record donations
- Donations automatically update donor history and stock
- Manage facility profile

### 🛡️ Admin Portal

- Dashboard with donors, facilities, donations, camps, and stock alerts
- Approve or reject pending facility registrations
- View all donors and facilities
- Role-protected admin APIs

### 🌐 General

- Responsive UI for mobile, tablet, and desktop
- Toast notifications for success/error feedback
- Swagger API documentation at `/api/doc`
- Centralized error handling with consistent JSON responses

---

## 🛠 Tech Stack

| Layer        | Technologies |
| ------------ | ------------ |
| **Frontend** | React 19, Vite 7, React Router 7, Tailwind CSS 4, Axios, Lucide React, react-hot-toast |
| **Backend**  | Node.js, Express 5, MongoDB, Mongoose 8, JWT, bcryptjs, CORS, dotenv |
| **Docs**     | Swagger (`swagger-jsdoc`, `swagger-ui-express`) |

---

## 🏗 How It Works

```text
┌─────────────────────────────┐
│        React SPA            │
│  Vite + Tailwind + Router   │
│  http://localhost:5173      │
└──────────────┬──────────────┘
               │ HTTP / JSON
               │ Authorization: Bearer <JWT>
               ▼
┌─────────────────────────────┐
│      Express REST API       │
│  Routes → Middleware →      │
│  Controllers → Models       │
│  http://localhost:5000      │
└──────────────┬──────────────┘
               │ Mongoose
               ▼
┌─────────────────────────────┐
│          MongoDB            │
│  Donors • Facilities •      │
│  Admins • Blood • Camps •   │
│  Blood Requests             │
└─────────────────────────────┘
```

- The frontend is a single-page app that talks to the backend over JSON.
- The backend is layered: **routes → middlewares → controllers → models**.
- Login returns a **JWT** stored in `localStorage` and sent as `Authorization: Bearer <token>`.
- Role middleware (`protectDonor`, `protectFacility`, `protectAdmin`) guards protected routes.

---

## 📁 Project Structure

```text
bbms/
├── README.md
├── .gitignore
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/               # Business logic
│   │   ├── adminController.js
│   │   ├── authContoller.js
│   │   ├── bloodLabController.js
│   │   ├── donorController.js
│   │   ├── facilityController.js
│   │   └── hospitalController.js
│   ├── middlewares/               # Auth & role guards
│   │   ├── authMiddleware.js
│   │   ├── donorMiddleware.js
│   │   └── facilityMiddleware.js
│   ├── models/                    # Mongoose schemas
│   │   ├── adminModel.js
│   │   ├── bloodCampModel.js
│   │   ├── bloodModel.js
│   │   ├── bloodRequestModel.js
│   │   ├── donorModel.js
│   │   └── facilityModel.js
│   ├── openapi/                   # Swagger setup
│   │   ├── index.js
│   │   └── authRoutes.js
│   ├── routes/                    # API endpoints
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── bloodLabRoutes.js
│   │   ├── donorRoutes.js
│   │   ├── facilityRoutes.js
│   │   └── hospitalRoutes.js
│   ├── seedAdmin.js               # Creates the first admin
│   ├── server.js                  # App entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layouts/DashboardLayout.jsx
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── about/
    │   │   └── contact/
    │   ├── pages/
    │   │   ├── admin/
    │   │   ├── auth/
    │   │   ├── bloodlab/
    │   │   ├── donor/
    │   │   ├── hospital/
    │   │   └── Landing.jsx
    │   ├── utils/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites

Make sure you have:

- **Node.js 18+** and **npm** → [Download](https://nodejs.org/)
- **MongoDB** running locally **or** a **MongoDB Atlas** connection string
- A modern browser

Check your versions:

```bash
node -v
npm -v
```

### 1. Clone the repository

```bash
git clone https://github.com/Kandregulasurya/blood-bank-management-system.git
cd blood-bank-management-system
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

---

## 🔐 Environment Variables

Create a file named **`.env`** inside the `backend/` folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/bbms
JWT_SECRET=replace-with-a-long-random-secret
PORT=5000
```

| Variable     | Description                                    |
| ------------ | ---------------------------------------------- |
| `MONGO_URI`  | MongoDB connection string (local or Atlas)     |
| `JWT_SECRET` | Secret used to sign and verify JWTs            |
| `PORT`       | Backend port (default `5000`)                  |

> ⚠️ **Never commit `.env`.** It is already ignored by `.gitignore`.

### Frontend variables — `frontend/.env` (optional)

```env
# Where the frontend should call the API.
# Local development:
VITE_API_URL=http://localhost:5000

# Website name shown in the header (optional):
VITE_WEBSITE_NAME=BBMS
```

The production value is already committed in **`frontend/.env.production`**:

```env
VITE_API_URL=https://blood-bank-management-system-0d24.onrender.com
```

> ⚠️ Vite bakes environment variables into the build **at build time**. If you change `VITE_API_URL` on your hosting provider, you must **redeploy** the frontend.
>
> All API calls now go through one file: `frontend/src/utils/api.js`. Change the backend URL in one place (env var) and every page follows.

---

## 👤 Create the Admin Account

The system needs at least one admin to approve facility registrations.

1. Open `backend/seedAdmin.js` and set the admin email/password you want.
2. From the `backend/` folder, run:

```bash
node seedAdmin.js
```

This removes any existing admin with the same email and creates a fresh one. The password is hashed automatically.

> Change the default credentials before deploying to production.

---

## ▶️ Running the App

Open **two terminals**.

### Terminal 1 — Backend

```bash
cd backend
npm start
```

`npm start` runs `nodemon server.js`. You can also use `node server.js`.

Expected output:

```text
✅ MongoDB Connected Successfully
Server running on port 5000 🚀
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

Open the URL shown in the terminal (usually **http://localhost:5173**).

### Helpful scripts

| Location   | Command             | Purpose                     |
| ---------- | ------------------- | --------------------------- |
| `backend`  | `npm start`         | Start backend with nodemon  |
| `backend`  | `node seedAdmin.js` | Seed the admin account      |
| `frontend` | `npm run dev`       | Start Vite dev server       |
| `frontend` | `npm run build`     | Production build            |
| `frontend` | `npm run preview`   | Preview production build    |
| `frontend` | `npm run lint`      | Run ESLint                  |

---

## ☁️ Deployment (Render + GitHub)

This project is deployed in two parts:

| Part     | Host   | URL                                                          |
| -------- | ------ | ------------------------------------------------------------ |
| Backend  | Render | `https://blood-bank-management-system-0d24.onrender.com`     |
| Frontend | Render / Vercel / Netlify | your frontend URL                            |

### How the frontend talks to the backend

Every API call now reads a single value from `frontend/src/utils/api.js`:

```js
const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
export const BACKEND_URL = rawUrl.replace(/\/+$/, "");
```

- **Local development:** no variable set → uses `http://localhost:5000`.
- **Production:** `frontend/.env.production` sets
  `VITE_API_URL=https://blood-bank-management-system-0d24.onrender.com`.
- The backend now reflects the request origin in CORS (`origin: true`), so the
  deployed frontend is allowed to call it.

### Deploy the backend on Render

1. Create a **Web Service** and connect this GitHub repo.
2. Set **Root Directory** to `backend`.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add environment variables:
   - `MONGO_URI` → your MongoDB Atlas connection string
   - `JWT_SECRET` → a long random string
   - `PORT` → leave unset; Render provides it automatically
6. Deploy and confirm `https://<your-service>.onrender.com/api/doc` returns Swagger UI.

> Free Render services sleep after inactivity, so the first request may take ~30–60 seconds.

### Deploy the frontend on Render

1. Create a **Static Site** and connect the same repo.
2. **Root Directory:** `frontend`
3. **Build Command:** `npm run build`
4. **Publish Directory:** `dist`
5. Add environment variable (optional, `frontend/.env.production` already has it):
   `VITE_API_URL=https://blood-bank-management-system-0d24.onrender.com`
6. Add a rewrite rule so client-side routing works:
   - **Source:** `/*`
   - **Destination:** `/index.html`
7. Deploy, then open the frontend URL and test login/register.

> Same flow works on **Vercel** or **Netlify**: root `frontend`, build `npm run build`, output `dist`, and the `/*` → `/index.html` rewrite.

### Push updates to GitHub

```bash
git add .
git commit -m "connect frontend to deployed backend"
git push
```

Render redeploys automatically on every push if **Auto-Deploy** is enabled.

---

## 👥 User Roles & Workflows

| Role        | Access                                                      |
| ----------- | ----------------------------------------------------------- |
| `donor`     | Donor dashboard, profile, donation history, camps           |
| `hospital`  | Hospital dashboard, blood requests, inventory, donor search |
| `blood-lab` | Lab dashboard, stock, camps, requests, donor donations      |
| `admin`     | Facility approval, donors, facilities, system statistics    |

### 🧑‍🦱 Donor flow

1. Register at `/register/donor`
2. Log in at `/login`
3. View eligibility and history at `/donor`
4. Browse camps at `/donor/camps`
5. Edit profile at `/donor/profile`

### 🏥 Facility flow

1. Register at `/register/facility` (hospital or blood lab)
2. Account starts as `pending`
3. Login is blocked until approved
4. Admin reviews it in **Admin → Verification**
5. On approval, status becomes `approved`
6. Login redirects by role:
   - hospital → `/hospital`
   - blood lab → `/lab`

### 📦 Blood request flow

1. Hospital creates a request at `/hospital/blood-request-create`
2. Request is stored as `pending`
3. Lab sees it at `/lab/requests`
4. Lab updates status (approved / rejected / fulfilled)
5. Hospital tracks it at `/hospital/blood-request-history`

### 🩸 Donation flow

1. Lab searches for a donor (name / email / phone)
2. Lab records a donation with quantity and blood group
3. Backend:
   - Validates the 3-month donation gap
   - Updates `lastDonationDate`
   - Appends to the donor's `donationHistory`
   - Adds a facility history entry
   - Increments the lab's blood stock

---

## 📡 API Reference

**Base URL:** `http://localhost:5000/api`

All protected routes require:

```http
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

### Auth — `/api/auth`

| Method | Endpoint    | Access  | Description                |
| ------ | ----------- | ------- | -------------------------- |
| POST   | `/register` | Public  | Register donor or facility |
| POST   | `/login`    | Public  | Login, returns JWT         |
| GET    | `/profile`  | Private | Get authenticated profile  |

### Donor — `/api/donor` *(donor token)*

| Method | Endpoint   | Description                          |
| ------ | ---------- | ------------------------------------ |
| GET    | `/profile` | Get profile + donation history       |
| PUT    | `/profile` | Update profile / password / group    |
| GET    | `/camps`   | List camps (search, status, paging)  |
| GET    | `/history` | Paginated donation history           |
| GET    | `/stats`   | Donation stats and eligibility       |

### Facility — `/api/facility` *(facility token)*

| Method | Endpoint     | Description                 |
| ------ | ------------ | --------------------------- |
| GET    | `/dashboard` | Facility dashboard summary  |
| GET    | `/profile`   | Get facility profile        |
| PUT    | `/profile`   | Update facility profile     |
| GET    | `/labs`      | List approved blood labs    |

### Admin — `/api/admin` *(admin token)*

| Method | Endpoint                | Description                     |
| ------ | ----------------------- | ------------------------------- |
| GET    | `/dashboard`            | System statistics and alerts    |
| GET    | `/facilities`           | List all facilities             |
| GET    | `/donors`               | List all donors                 |
| PUT    | `/facility/approve/:id` | Approve a facility              |
| PUT    | `/facility/reject/:id`  | Reject a facility with reason   |

### Blood Lab — `/api/blood-lab` *(lab token)*

| Method | Endpoint              | Description                          |
| ------ | --------------------- | ------------------------------------ |
| GET    | `/dashboard`          | Lab dashboard statistics             |
| GET    | `/history`            | Lab activity history                 |
| GET    | `/camps`              | List camps (search/sort/paging)      |
| POST   | `/camps`              | Create a camp                        |
| PUT    | `/camps/:id`          | Update a camp                        |
| PATCH  | `/camps/:id/status`   | Update camp status                   |
| DELETE | `/camps/:id`          | Delete a camp                        |
| GET    | `/blood/stock`        | Get blood stock                      |
| POST   | `/blood/add`          | Add units to stock                   |
| POST   | `/blood/remove`       | Remove units from stock              |
| GET    | `/blood/requests`     | Get hospital requests                |
| PUT    | `/blood/requests/:id` | Update request status                |
| GET    | `/labs`               | List approved labs                   |
| GET    | `/donors/search`      | Search donors (`?term=...`)          |
| POST   | `/donors/donate/:id`  | Record a donation                    |
| GET    | `/donations/recent`   | Recent donations and stats           |

### Hospital — `/api/hospital` *(hospital token)*

| Method | Endpoint              | Description                   |
| ------ | --------------------- | ----------------------------- |
| GET    | `/dashboard`          | Hospital dashboard            |
| GET    | `/blood/stock`        | Hospital blood inventory      |
| GET    | `/blood/requests`     | Hospital's requests           |
| POST   | `/blood/request`      | Create a blood request        |
| GET    | `/history`            | Hospital activity history     |
| GET    | `/donors`             | Search/filter donor directory |
| POST   | `/donors/:id/contact` | Log a donor contact attempt   |

### API Docs

Interactive Swagger UI:

```text
http://localhost:5000/api/doc
```

---

## 🗄 Database Models

### `Donor`

- Name, email, password (hashed, `select: false`)
- Phone, role (`donor`)
- Address (street, city, state, pincode)
- Blood group, age, gender, weight
- `lastDonationDate`, `eligibleToDonate`
- `donationHistory[]` (date, facility, blood group, quantity, remarks, verified)
- `contactHistory[]`
- Virtual `isEligible` (90-day cooldown)

### `Facility`

- Name, email, password (hashed)
- Phone, emergency contact, address
- Registration number, type (`hospital` / `blood-lab`)
- Category, documents, operating hours
- `status` (`pending` / `approved` / `rejected`)
- `rejectionReason`, `history[]`
- Security fields (`lastLogin`, `loginAttempts`, `lockUntil`, `isActive`)

### `Admin`

- Name, email, password (hashed)
- Role (`admin` / `superadmin`)

### `Blood`

- Blood group, quantity, expiry date
- Either `bloodLab` or `hospital` reference (validated)
- Indexed by facility and blood group

### `BloodCamp`

- Hospital reference, title, description
- Date, start/end time
- Location (venue, city, state, pincode)
- Expected/actual donors, status (`Upcoming`, `Ongoing`, `Completed`, `Cancelled`)

### `BloodRequest`

- Hospital and lab references
- Blood type and units
- Status and timestamps used by hospital and lab dashboards

---

## 🔒 Security

- Passwords hashed with **bcrypt** (12 salt rounds)
- JWTs expire after **7 days**
- Passwords excluded from query results (`select: false`)
- Protected routes verify the token **and** the user's role
- Admin endpoints require `protectAdmin`
- Facility accounts cannot log in until approved
- CORS configured for `http://localhost:5173`
- `.env` is ignored by Git
- Donors can only update their own profile

**Before production:**

- Use a strong random `JWT_SECRET`
- Move hardcoded API URLs to environment variables
- Add rate limiting and HTTPS
- Restrict CORS to your deployed frontend domain
- Add a password-reset flow

---

## 🧯 Troubleshooting

| Problem | Fix |
| ------- | --- |
| **MongoDB connection error** | Check `MONGO_URI`; for Atlas, whitelist your IP and verify credentials |
| **`MONGO_URI is not set`** | Create `backend/.env` |
| **CORS error** | Backend allows `http://localhost:5173`; update the origin in `backend/server.js` if Vite uses another port |
| **401 Unauthorized** | Log in again; confirm `localStorage.getItem("token")` exists and is sent as a Bearer token |
| **Facility cannot log in** | Facility must be approved by an admin |
| **Admin dashboard fails** | Run `node seedAdmin.js` and log in as admin |
| **Blank website name** | Set `VITE_WEBSITE_NAME` in `frontend/.env` (falls back to `BBMS`) |
| **Wrong API host** | Frontend API URLs are hardcoded to `http://localhost:5000`; update them if needed |
| **Large chunk build warning** | Warning only, not a failure; use `React.lazy` for code-splitting |

---

## 🗺 Roadmap / Known Limitations

- Some `react-hooks/exhaustive-deps` ESLint warnings (non-blocking)
- Password reset is not implemented
- Some dashboard metrics are placeholders
- No automated test suite yet

---

## 📄 License

This project is intended for **educational and demonstration purposes**. Review and harden it before using it with real medical data.

---

<p align="center">Made with ❤️ to help save lives</p>
