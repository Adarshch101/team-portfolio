# Premium MERN Team Portfolio Website

A production-ready, highly responsive, animated, and SEO-friendly portfolio website built using the MERN Stack (MongoDB, Express, React, Node) with Tailwind CSS, Framer Motion, and Material UI. 

This website represents a team of three freelance developers:
1. **Alex Rivera**: Lead Full-Stack Architect
2. **Jessica Chen**: UI/UX Designer & Frontend Engineer
3. **Marcus Vance**: Backend & AI Integration Engineer

## Key Features

- **Dynamic Hero Section**: Interactive background particles, typing header animation, company profile download, and smooth scroll indicators.
- **Glassmorphic Aesthetic**: Modern SaaS visual design with rich color gradients, rounded cards, and elegant dark/light mode toggles.
- **Interactive Team Cards**: Profile cards with hover-expandable trays detailing developer location, experience, custom resume downloads, and social links.
- **Categorized Skills Tab**: Responsive progress bars that animate from 0% when visible in the viewport.
- **Search & Pagination**: Live text-searching and category-filtering for portfolio project items.
- **Client Testimonials Carousel**: Reviews slider showing rating stars and client profiles.
- **Secure Admin Panel**: Protected dashboard with login sessions secured via JWT.
  - **CRUD Operations**: Modify team members, skills, projects, testimonials, services, and inbox messages.
  - **Global Settings Control**: Instantly customize team name, tagline, and coordinates live.
  - **Local Media Uploads**: Multer-integrated image uploading system.
- **SEO & Performance**: Configured semantic HTML, meta descriptions, lazy image loads, and skeleton card loaders.

---

## Tech Stack

### Frontend
- **React.js** (scaffolded via Vite)
- **React Router DOM** (routing)
- **Tailwind CSS** (design tokens and HSL palettes)
- **Framer Motion** (smooth layout transitions and progress bars)
- **Material UI & Emotion** (MUI elements)
- **React Icons** (SVG visual badges)
- **Axios** (API requests wrapper)
- **React Toastify** (notifications)

### Backend
- **Node.js** & **Express.js** (web server layer)
- **MongoDB** (local database)
- **Mongoose** (schema model modeling)
- **JWT** (JSON Web Tokens authentication)
- **Multer** (local file image storage)
- **Express Validator** (schema request body validators)
- **Bcryptjs** (secure password hashing)
- **Dotenv** & **CORS**

---

## Folder Structure

```text
portfolio3/
├── client/                     # React/Vite Frontend
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # Reusable widgets (Navbar, Hero, About, Team, etc.)
│   │   ├── context/            # AuthContext & ThemeContext
│   │   ├── pages/              # Main layout page views
│   │   ├── services/           # API fetch helpers
│   │   ├── App.jsx             # Entry router
│   │   └── index.css           # Global custom classes
│   └── package.json
└── server/                     # Express Backend
    ├── config/                 # Mongoose connector
    ├── controllers/            # Controller layers (Business Logic)
    ├── middleware/             # Protected hooks and upload setups
    ├── models/                 # Database Mongoose Schemas
    ├── routes/                 # API routing endpoints
    ├── uploads/                # Local uploaded media storage
    ├── seed.js                 # Seeding script
    └── server.js               # Express entry
```

---

## Getting Started

### Prerequisites
1. Install **Node.js** (v16+ recommended).
2. Ensure you have a local instance of **MongoDB** running on your system (`mongodb://127.0.0.1:27017`).

---

### Step 1: Set up the Backend Server

1. Open your terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the environment variables:
   A pre-configured `.env` file has been provided. If you need to make changes, inspect the file contents:
   ```text
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/team_portfolio
   JWT_SECRET=antigravity_team_portfolio_jwt_secret_key_182736
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```
4. **Seed the Database**:
   Populate the database with default settings, 3 team members, initial skills, services, projects, client reviews, and an admin user account:
   ```bash
   npm run seed
   ```
5. Launch the backend server in development mode (using Nodemon):
   ```bash
   npm run dev
   ```
   The backend API will run on `http://localhost:5000`.

---

### Step 2: Set up the Frontend Client

1. Open another terminal window and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
   Vite will spin up the web app on `http://localhost:5173`. 
   *Note: Vite has been pre-configured with a reverse proxy for `/api` and `/uploads` pointing to port 5000, eliminating CORS issues.*

---

## Admin Credentials
To enter the Admin Panel, navigate to **Admin Login** in the navigation bar or go directly to `http://localhost:5173/login`:

- **Email**: `admin@team.com`
- **Password**: `adminpassword`
