# Animal Welfare System — MERN Stack Platform

Digital platform for **Shree’s Animal Rescue Nepal** to streamline animal rescue, adoptions, donations, volunteer coordination, and public storytelling. Built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and designed around a red and white visual identity inspired by the organisation’s branding.

## Contents
- [Features](#features)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Key API Endpoints](#key-api-endpoints)
- [Security & Performance](#security--performance)
- [Modelling Assets](#modelling-assets)
- [Next Iterations](#next-iterations)

## Features
- **Animal management:** Admin CRUD for rescued animals, adoption status tracking, public profiles.
- **Adoption workflow:** Applications with validation, approval/rejection, adopter status tracking.
- **Donations:** Esewa/Khalti-ready flow with receipts, donor history, admin financial dashboard.
- **Volunteer coordination:** Registrations and profile management.
- **Content management:** Admin can publish rescue stories, updates, and educational articles.
- **Admin workspace:** Role-restricted panel with sections for overview analytics, animal CRUD, adoption queue, donation ledger, volunteer coordination, and content publishing.
- **Authentication & RBAC:** JWT, bcrypt, role-based middleware for admin/volunteer/donor/adopter/visitor.
- **Responsive frontend:** React + Tailwind CSS (red/white theme), React Router, Axios-powered data layer.
- **Dashboards:** Admin overview of animals, adoptions, donations, and volunteers.

## Architecture
- **Backend:** Node.js, Express.js, Mongoose, Joi validation, layered controllers/services/middlewares aligned with MVC best practices.
- **Frontend:** React (Vite), Tailwind CSS, component-based UI, global auth context, protected routing.
- **Database:** MongoDB with collections for users, admins, animals, adoption applications, donations, volunteer profiles, and content.
- **Auth:** JWT tokens, bcrypt password hashing, request interceptors for API calls.
- **Payments:** Ready for Esewa/Khalti integrations (service stubs included for gateway integration).

## Project Structure
```
Animal Rescue and Adoption/
├── backend/                 # Express API
│   ├── src/
│   │   ├── config/          # env + database connection
│   │   ├── controllers/     # REST controllers
│   │   ├── middlewares/     # auth, validation, errors
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Route definitions
│   │   ├── services/        # (e.g. payment stubs)
│   │   ├── utils/           # helpers (token, responses)
│   │   └── validators/      # Joi schemas
│   └── env.example          # backend environment template
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # UI, layout, forms
│   │   ├── context/         # Auth provider
│   │   ├── data/            # Mock seed data
│   │   ├── hooks/           # Custom hooks
│   │   ├── layouts/         # Layout shells
│   │   ├── pages/           # Route-aligned pages
│   │   ├── services/        # Axios clients
│   │   └── utils/           # Formatting helpers
│   └── env.example          # frontend environment template
├── docs/
│   └── diagrams.md          # Use-case, class, ER, activity diagrams (Mermaid)
├── README.md
└── package.json             # (monorepo-level scripts can be added later)
```

## Prerequisites
- Node.js 18+
- npm 9+
- MongoDB 6+ (local instance or Atlas cluster)

> Tip: Create two terminals—one for the backend API (`backend/`) and one for the frontend (`frontend/`).

## Getting Started

### 1. Backend API
```bash
cd backend
cp env.example .env        # if on Windows: copy env.example .env
npm install
npm run dev                # starts server on http://localhost:5000
```

### 2. Frontend Client
```bash
cd frontend
cp env.example .env        # set VITE_API_BASE_URL if backend is remote
npm install
npm run dev                # launches Vite dev server (default http://localhost:5173)
```

### 3. MongoDB
- Ensure MongoDB is running locally (`mongodb://127.0.0.1:27017/animal_welfare_system`) or update `MONGO_URI` in the backend `.env`.
- Seed data can be added via MongoDB Compass or dedicated seed scripts (future work).

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | API port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/animal_welfare_system` |
| `JWT_SECRET` | Secret for signing tokens | `replace_with_strong_secret` |
| `JWT_EXPIRES_IN` | Token TTL | `7d` |
| `CORS_ORIGINS` | Comma separated allowed origins | `http://localhost:5173,http://localhost:3000` |
| `ESEWA_API_KEY` | Esewa integration key | _blank_ |
| `KHALTI_API_KEY` | Khalti integration key | _blank_ |

### Frontend (`frontend/.env`)
| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Base URL for API requests | `http://localhost:5000/api` |

## Available Scripts

### Backend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start Express server with Nodemon |
| `npm start` | Start server without hot reload |

### Frontend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview built app |

## Key API Endpoints

| Method | Endpoint | Description | Roles |
|--------|----------|-------------|-------|
| `POST` | `/api/auth/register` | Register visitor / adopter / donor / volunteer | Public |
| `POST` | `/api/auth/login` | Authenticate user | Public |
| `GET`  | `/api/animals` | List animals with filters | Public |
| `POST` | `/api/animals` | Create animal profile | Admin |
| `POST` | `/api/adoptions` | Submit adoption application | Authenticated (visitor/adopter/donor/volunteer) |
| `PATCH` | `/api/adoptions/:id/status` | Approve / reject application | Admin |
| `POST` | `/api/donations` | Record monetary/supplies donation | Public (token optional) |
| `GET` | `/api/donations/stats` | Aggregate donation stats | Admin |
| `POST` | `/api/volunteers/register` | Register or upgrade to volunteer | Public (existing users must login) |
| `GET` | `/api/dashboard/summary` | Admin dashboard metrics | Admin |

> Full list of endpoints lives inside `backend/src/routes/`.

## Security & Performance
- **Auth:** JWT bearer tokens, bcrypt password hashing.
- **Validation:** Joi schemas and centralized middleware.
- **CORS & Rate limiting:** Configurable origins, `express-rate-limit` to mitigate abuse.
- **Helmet:** Secure HTTP headers.
- **Input hardening:** Validation guards against NoSQL injection by limiting fields.
- **Performance targets:** API designed for <2s response under 50 concurrent users. Further scaling via clustering, caching, and CDN can be added.

## Modelling Assets
Mermaid-based diagrams covering use cases, class relationships, ER model, and a sample adoption activity flow are provided in `docs/diagrams.md`. Export to PNG/PDF via tools like [Mermaid Live Editor](https://mermaid.live/).

## Next Iterations
- Integrate real payment gateways (Esewa/Khalti) using the stubs in `payment.service.js`.
- Add image upload support (Multer + cloud storage such as Cloudinary or AWS S3).
- Implement email/SMS notifications for adoption updates and volunteer assignments.
- Add pagination, search optimisations, and caching for large datasets.
- Expand automated testing (Jest/Supertest for backend, React Testing Library for frontend).
- Introduce CI/CD pipelines and containerization (Docker).
- Implement audit logging and analytics dashboards.

---
Built with ❤️ for the animals of Kathmandu. Contributions and feedback welcome!


Admin Email: admin@example.com
Admin Password: admin123

Note: For future reference, you can run this seed script anytime using:
npm run seed:admin
This will ensure the admin user exists with the correct credentials.
And as for port disturbance use:
npx kill-port 5000

<!-- for backend: npm start
for frontend: npm run dev -->