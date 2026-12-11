# TripTales – Travel Planning Website (MERN)

SE-385 Web Frameworks semester project. Explore tourist destinations in Pakistan, plan trips with a day-wise itinerary, calculate the budget, and save favourite places. Admins manage destinations and categories.

**Team lead:** Khadija · **Team:** Khadija · Sania Saeed · Zoya Mateen · Aiman Fatima · Nimra Akhlaq

## Live links

| | |
| --- | --- |
| Front end (Vercel) | _add link after deployment_ |
| API (Render) | _add link after deployment_ |
| GitHub | _add repo link_ |

**Demo logins** (created by `npm run seed`)

| Role | Email | Password |
| --- | --- | --- |
| User | user@triptales.com | User@123 |
| Admin | admin@triptales.com | Admin@123 |

> Render's free server sleeps when idle. Open the API link a minute before a demo.

## Tech stack

React (Vite) · React Router · Axios · Context API · Node.js · Express · MongoDB Atlas · Mongoose · JWT · bcrypt · express-validator

## Folder structure

```
triptales/
├── client/                 React app (Vite)
│   └── src/ components · pages · context · hooks · services · styles
├── server/                 Express API
│   └── config · models · controllers · routes · middleware · seed
└── docs/                   TEAM_TASKS.md, ISSUES.md
```

## Run locally

**1. Database** – create a free cluster on MongoDB Atlas, a database user, and allow network access (0.0.0.0/0). Copy the `mongodb+srv://` string.

**2. Server**

```bash
cd server
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm install
npm run seed              # categories, destinations, demo user + admin
npm run dev               # http://localhost:5000
```

**3. Client**

```bash
cd client
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev               # http://localhost:5173
```

## API summary

| Area | Endpoints | Access |
| --- | --- | --- |
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` | public / logged in |
| Categories | `GET /api/categories`, `POST`, `PUT /:id`, `DELETE /:id` | GET public, rest admin |
| Destinations | `GET /api/destinations?search=&region=&category=`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id` | GET public, rest admin |
| Trips | `GET /api/trips?search=`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`, `POST /:id/itinerary`, `DELETE /:id/itinerary/:dayId/:activityId` | logged in, owner only |
| Favourites | `GET /api/favorites`, `POST /:destinationId`, `DELETE /:destinationId` | logged in |
| Admin | `GET /api/admin/stats` | admin |

Collections: `users`, `categories`, `destinations`, `trips`, `favorites` (relations: destination→category, trip→user, trip→destination, favorite→user/destination).

## Deployment

1. **Atlas:** cluster, DB user, Network Access `0.0.0.0/0`, copy the connection string.
2. **Render (API):** New → Web Service → connect repo → Root Directory `server` → Build `npm install` → Start `npm start` → env vars `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL, no trailing slash). Run `npm run seed` once locally with the Atlas `MONGO_URI` in `.env`.
3. **Vercel (client):** Add New → Project → import repo → Root Directory `client` → Framework Vite → env var `VITE_API_URL` = `https://your-api.onrender.com/api`. `client/vercel.json` makes page refresh work.
4. Test: register, log in as user and admin, try every feature on the live site and on a phone.

Never commit `.env`.

## Git workflow

- One branch per issue (`feature/…`), never commit to `main`.
- Open a pull request with `Closes #N`; a teammate reviews, comments and approves; then merge.
- Clear commit messages ("Add trip planner form", not "update").
- See `docs/TEAM_TASKS.md` for who does what and `docs/ISSUES.md` for all issues.
