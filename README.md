# SheCan Foundation

A full-stack form application for [SheCan Foundation](https://shecanfoundation.org/). Visitors can submit messages through a public form; administrators sign in to review, update status, and delete submissions.

## Features

- **Public contact form** — name, email, and message with client- and server-side validation
- **Admin authentication** — JWT-based login with protected routes
- **Admin panel** — list submissions, change status (`new`, `read`, `archived`), and delete entries
- **Auto-seeded admin** — default admin account created on server startup when configured in environment variables

## Tech Stack

| Layer    | Technologies                 |
| -------- | ---------------------------- |
| Frontend | React 19, Vite, React Router |
| Backend  | Node.js, Express 5, Mongoose |
| Database | MongoDB                      |
| Auth     | JWT, bcryptjs                |

## Project Structure

```
SheCanFoundation/
├── Backend/
│   ├── config/          # Database and environment config
│   ├── controllers/     # Auth and submission logic
│   ├── middleware/      # Auth, error handling
│   ├── models/          # Admin and Submission schemas
│   ├── routes/          # API routes
│   └── server.js        # Express entry point
└── Frontend/
    └── src/
        ├── components/  # Navbar, ProtectedRoute
        ├── context/     # AuthContext
        ├── pages/       # HomePage, AdminLogin, AdminPanel
        └── utils/       # API client, validation
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- A [MongoDB](https://www.mongodb.com/) database (local or Atlas)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd SheCanFoundation
```

### 2. Backend setup

```bash
cd Backend
npm install
```

Create or edit `Backend/config/config.env` with your values:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRE=7d
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password
```

Start the API server:

```bash
npm start
```

The server runs at `http://localhost:5000` by default.

### 3. Frontend setup

In a separate terminal:

```bash
cd Frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`. Vite proxies `/api` requests to the backend during development (see `Frontend/vite.config.js`).

## API Overview

| Method | Endpoint                      | Access | Description              |
| ------ | ----------------------------- | ------ | ------------------------ |
| GET    | `/`                           | Public | API status message       |
| GET    | `/api/health`                 | Public | Health and DB status     |
| POST   | `/api/auth/login`             | Public | Admin login              |
| GET    | `/api/auth/me`                | Admin  | Current admin profile    |
| POST   | `/api/submissions`            | Public | Create submission        |
| GET    | `/api/submissions`            | Admin  | List all submissions     |
| PATCH  | `/api/submissions/:id/status` | Admin  | Update submission status |
| DELETE | `/api/submissions/:id`        | Admin  | Delete submission        |

Protected routes require a `Bearer` token in the `Authorization` header.

## Routes (Frontend)

| Path           | Description             |
| -------------- | ----------------------- |
| `/`            | Public form             |
| `/admin/login` | Admin login             |
| `/admin`       | Admin panel (protected) |

## License

ISC (backend). See individual `package.json` files for dependency licenses.
