# TeamNest — Admin & Employee Management System

**TeamNest** is a full-stack Admin and Employee Management web application built with **React**, **Redux Toolkit**, **Node.js**, **Express**, and **MongoDB**. It features secure JWT authentication using `httpOnly` cookies, Role-Based Access Control (RBAC), protected client and server routes, and a modular architecture designed for managing employees, dashboards, chats, and workplace operations.

---

## Key Features

### Authentication & Security
- **User Registration & Login:** Password hashing with `bcrypt` and secure token generation (`accessToken` and `refreshToken`).
- **`httpOnly` Cookie Sessions:** Credentials are stored in `httpOnly` cookies rather than `localStorage` to reduce XSS exposure.
- **Persistent Sessions:** Automatically restores the logged-in user on page reload via `GET /api/auth/me` and Redux state (`currentLoggedEmployee`).

### Role-Based Access Control (RBAC)
- **Distinct User Roles:** Supports `admin` and `employee` roles at both database and routing levels.
- **Frontend Route Guards:** `PublicRoute` redirects authenticated users away from login/register pages, while `ProtectedRoute` restricts private dashboards to authorized users.
- **Backend Middleware:** `protect` middleware validates incoming JWT cookies and attaches the authenticated user to `req.user`.

### Modular Workplace Architecture
- **Admin Module:** Dedicated workspace for administrators to manage employee accounts, roles, and organizational workflows.
- **Employee Module:** Self-service portal for employees to view profiles, updates, and assigned activities.
- **Dashboard & Chats:** Dedicated feature modules for analytics/overview (`dashboard`), internal communication (`chats`), and user preferences (`settings`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (Vite), Redux Toolkit, React Router, Axios |
| **Backend** | Node.js, Express.js, Mongoose, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `cors` |
| **Database** | MongoDB |

---

## Project Structure

```text
TeamNest/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection setup
│   │   ├── controllers/
│   │   │   └── authController.js     # Register, login, and getMe logic
│   │   ├── middleware/
│   │   │   └── authMiddleware.js     # JWT cookie verification (protect)
│   │   ├── models/
│   │   │   └── user.js               # Mongoose User/Employee schema & hooks
│   │   ├── routes/
│   │   │   └── authRoute.js          # Authentication API routes
│   │   └── utils/
│   │       └── token.js              # Access & refresh token helpers
│   ├── .env                          # Backend environment variables (gitignored)
│   ├── index.js                      # Express server entry point
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── features/
│   │   │   │   ├── admin module/     # Admin management UI & logic
│   │   │   │   ├── employee module/  # Employee portal UI & logic
│   │   │   │   ├── auth/             # Auth pages, hooks (useAuth), & Redux state
│   │   │   │   ├── chats/            # Team messaging feature
│   │   │   │   ├── dashboard/        # Dashboard components & pages
│   │   │   │   └── settings/         # Account & app settings
│   │   │   ├── layouts/              # AuthLayout & DashboardLayout
│   │   │   ├── protectedRoutes/      # PublicRoute & ProtectedRoute wrappers
│   │   │   ├── routes/               # AppRoutes configuration
│   │   │   └── shared/               # Shared components, hooks, & Redux store
│   │   ├── config/
│   │   │   └── axiosInstance.jsx     # Pre-configured Axios client with credentials
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
