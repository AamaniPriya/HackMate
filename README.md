# HackMate

HackMate helps college students in **Delhi/NCR** find teammates for hackathons and projects based on their skills and cross-functional roles (**Developer, Designer, AI/ML, Presenter**).

## Tech Stack
- **Frontend:** Plain HTML, CSS, vanilla JavaScript (white & blue theme via CSS variables)
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (`jsonwebtoken`) + `bcryptjs`

## Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

## Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Check `.env` in the project root:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/hackmate2
   JWT_SECRET=hackmate_dev_secret_change_me_in_production
   ```
   *(Replace `JWT_SECRET` with a strong random secret before deploying.)*
3. Seed 10 sample students (including 2 from ABES Engineering College and 2 from GL Bajaj Institute):
   ```bash
   npm run seed
   ```
   All seeded demo accounts use the password: `password123`
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints
All responses follow `{ success, message, data }`.

### Auth
- `POST /api/auth/register` — Create a student account
- `POST /api/auth/login` — Log in and get a JWT
- `GET /api/auth/me` — Get current logged-in profile (requires `Authorization: Bearer <token>`)

### Users
- `GET /api/users` — List all students (newest first, no filters or search)
- `GET /api/users/:id` — Get a single student's public profile
- `PUT /api/users/me` — Update logged-in user's profile (requires `Authorization: Bearer <token>`)

### Pending Features
- `routes/posts.js` and `routes/requests.js` contain `// TODO` placeholders.
- See [TODO.md](TODO.md) for the checklist of remaining work.

## Project Structure
```
hackmate/
├── server.js
├── .env
├── package.json
├── seed.js
├── TODO.md
├── README.md
├── models/          (User.js, Post.js, JoinRequest.js)
├── routes/          (auth.js, users.js, posts.js, requests.js)
├── middleware/      (auth.js)
└── public/          (HTML pages, css/style.css, js/*.js)
```
