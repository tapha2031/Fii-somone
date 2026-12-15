# Fii-Somone — Coastal Discovery & Local Tourism Platform

**Fii-Somone** is a full-stack web application showcasing the lagoon, mangroves, beaches, and local destinations of **Somone, Senegal**. Visitors can explore curated places, filter local contacts, register or sign in to leave 1–5 star ratings and reviews, and administrators can manage destinations (including direct image uploads) through a protected admin dashboard.

---

## Live Deployment

- **Frontend (Web App):** `<fii-somone-jet.vercel.app>`
- **Backend (REST API):** `<https://fii-somone.onrender.com>`

---

## Features

### Public & Visitor Experience
- **Editorial Homepage:** Full-viewport rotating hero banner, identity & conservation storytelling, and featured destination highlights.
- **Destination Discovery (`/places` & `/places/:id`):** Browse all places with live average star ratings and review counts, plus dedicated detail pages with hours, location, and one-tap phone contacts.
- **Directory & Live Search (`/contact`):** Filter places in real time by name, category, or phone number.
- **User Ratings & Reviews:** Authenticated users can submit, update, or delete their 1–5 star rating and comment (one review per user per place, automatically recalculating average scores).

### Authentication, Authorization & Admin Dashboard
- **JWT Authentication (`401 Unauthorized`):** User registration and login (`POST /api/auth/register`, `POST /api/auth/login`) backed by salted `bcryptjs` password hashing and stateless JSON Web Tokens (`expiresIn: 2h`).
- **Role-Based Access Control (`403 Forbidden`):** `requireAuth` and `requireRole("admin")` Express middleware protect administrative write endpoints, paired with frontend route guards (`ProtectedAdminRoute`).
- **Admin Place Management (`/admin/places`):** Create, edit, and delete destinations with `multer` multipart image upload support (`.jpg`, `.jpeg`, `.png`, `.webp`) and automatic cleanup of replaced/deleted files.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, React Router, Axios, Vite, Custom Responsive CSS |
| **Backend** | Node.js, Express, Multer (file uploads), CORS, dotenv |
| **Database & ORM** | SQLite (`fiisomone.db`), Sequelize ORM |
| **Security & Auth** | `bcryptjs` (password hashing), `jsonwebtoken` (JWT), Role-Based Middleware |

---

## Project Structure

```text
fiisomone/
├── backend/
│   ├── controllers/
│   │   ├── authController.js      # User registration, login, bcrypt & JWT signing
│   │   ├── placeController.js     # Place CRUD, image cleanup, rating aggregation
│   │   └── ratingController.js    # Get, upsert, and delete user ratings/reviews
│   ├── database/
│   │   └── db.js                  # Sequelize SQLite connection configuration
│   ├── middleware/
│   │   ├── authMiddleware.js      # requireAuth, requireRole, optionalAuth
│   │   └── uploadMiddleware.js    # Multer disk storage & image validation
│   ├── models/
│   │   ├── User.js                # User schema (name, email, password_hash, role)
│   │   ├── Place.js               # Place schema (details, category, image_url)
│   │   └── Rating.js              # Rating schema & User/Place associations
│   ├── routes/
│   │   ├── authRoutes.js          # /api/auth endpoints
│   │   └── placeRoutes.js         # /api/places & /api/places/:id/ratings endpoints
│   ├── uploads/                   # Uploaded destination images (served at /uploads)
│   ├── .env.example               # Environment variable template
│   ├── package.json
│   └── server.js                  # Express entry point & Sequelize sync
│
└── frontend/
    ├── public/                    # Static assets & local hero/explore images
    ├── src/
    │   ├── components/            # Navbar, Footer, PlaceCard, PlaceForm, Route Guards
    │   ├── context/               # AuthContext for persistent JWT session state
    │   ├── pages/                 # Home, Places, PlaceDetails, Contact, Auth, Admin
    │   ├── services/              # Axios API service layer (placeService, authService)
    │   ├── App.jsx                # Client-side routes
    │   └── main.jsx
    ├── .env.example
    └── package.json
```

---

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Create a new user account and return a JWT |
| `POST` | `/api/auth/login` | Public | Authenticate user/admin credentials and return a JWT |

### Places & Reviews (`/api/places`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/places` | Public | List all places with `average_rating` and `rating_count` |
| `GET` | `/api/places/:id` | Public | Get single place details and rating statistics |
| `POST` | `/api/places` | Admin (`JWT`) | Create a new place (`multipart/form-data` image upload) |
| `PUT` | `/api/places/:id` | Admin (`JWT`) | Update an existing place and optionally replace its image |
| `DELETE` | `/api/places/:id` | Admin (`JWT`) | Delete a place and remove its uploaded image |
| `GET` | `/api/places/:id/ratings` | Public / Optional JWT | Fetch all reviews for a place (plus current user's review) |
| `POST` | `/api/places/:id/ratings` | Authenticated (`JWT`) | Submit or update a 1–5 star rating and comment |
| `DELETE` | `/api/places/:id/ratings` | Authenticated (`JWT`) | Delete the logged-in user's rating for a place |

---

## Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Configure & Start the Backend
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (do not commit `.env` to Git):
```env
PORT=5050
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_a_strong_random_secret
ADMIN_EMAIL=admin@fiisomone.com
ADMIN_PASSWORD_HASH=<your_bcrypt_hash>
```

Start the Express server:
```bash
node server.js
# Backend runs at http://localhost:5050
```

### 3. Configure & Start the Frontend
Open a second terminal:
```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (optional locally, defaults to `http://localhost:5050`):
```env
VITE_API_URL=http://localhost:5050
```

Start the Vite development server:
```bash
npm run dev
# Frontend runs at http://localhost:5173
```

---

## Security & Architecture Highlights

- **Authentication vs. Authorization:** Identity verification (`requireAuth` decoding the Bearer JWT and populating `req.user`) is decoupled from permission enforcement (`requireRole("admin")` and user-scoped `user_id` ownership checks on ratings).
- **Stateless Expiring Sessions:** Tokens are signed with `JWT_SECRET` and expire automatically after 2 hours (`expiresIn: "2h"`).
- **Parameterized ORM Queries:** All database operations run through Sequelize models with unique composite indexing (`[place_id, user_id]`) and cascade deletes.
