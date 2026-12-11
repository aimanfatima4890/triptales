# TripTales – Team Task Division

Five members, 18 issues, 18 pull requests. Every member has **2+ merged PRs** (3–5 each) and **3–4 reviews** to give.

## How to use this project (important)

1. Khadija (team lead) creates the GitHub repo and adds everyone (see README section Git workflow).
2. **Everyone keeps two folders:** `triptales` (the real git repo) and `triptales-reference` (this unzipped project, outside the repo). Run and test the app from the reference folder, and **copy only your own files** into your repo branch.
3. For each issue: create the branch, copy the listed files, **read and understand them**, run them, make small commits with clear messages, push, open a PR with `Closes #N`, ask the reviewer.
4. The reviewer reads the code, leaves at least 2 useful comments, then approves. Then the author merges.
5. AI tools are allowed, but each member must be able to explain her files in the viva. Understand every line you commit.

## Merge order

1. #1 setup → 2. #2 theme, #3 error handling/api, #4 auth backend, #6 categories, #7 destinations, #8 trips, #9 favourites (backend can go in parallel) → 3. #5 auth UI, #10 budget, #11 planner, #12 my trips, #13 explore, #14 details, #15 admin, #16 home/404 → 4. #17 app routing → 5. #18 deployment.

| Member | Role | Issues (PRs) | Reviews |
| --- | --- | --- | --- |
| Sania | Trips · Itinerary · My Trips | #8, #11, #12 | #3, #6, #13, #17 |
| Zoya | Destinations · Categories · Admin Dashboard | #6, #7, #15 | #1, #8, #10, #16 |
| Khadija | Team Lead · Authentication · Deployment | #1, #4, #5, #17, #18 | #2, #12, #14 |
| Aiman | Explore · Destination Details · Favourites | #9, #13, #14 | #5, #7, #11, #18 |
| Nimra | UI/UX Theme · Shared Components · Budget Calculator · Error Handling | #2, #3, #10, #16 | #4, #9, #15 |

## Sania – Trips · Itinerary · My Trips

**Report:** Part 4 (screenshots on desktop and mobile; Nimra helps)

**Viva – be ready to explain:**
- Trip schema: embedded itinerary vs referenced collections, virtuals
- Why trips return 403 for other users
- How activities are added/removed (day sub-documents)
- How TripForm validates and why the form has a key prop
- useEffect / useFetch dependencies in TripPlanner

### Issue #8 – Trips API with itinerary and owner-only access

Branch `feature/trips-api` · Reviewer: Zoya

Files:
- `server/models/Trip.js`
- `server/controllers/tripController.js`
- `server/routes/tripRoutes.js`

```bash
git checkout main && git pull origin main
git checkout -b feature/trips-api
# copy the files above from triptales-reference into this repo, then:
git add server/models/Trip.js
git add server/controllers/tripController.js
git add server/routes/tripRoutes.js
git commit -m "Add trips api with itinerary and owner-only access"
git push -u origin feature/trips-api
# open the Pull Request on GitHub: title "Trips API with itinerary and owner-only access", description "Closes #8"
```

### Issue #11 – Trip Planner page with day-wise itinerary

Branch `feature/trip-planner-ui` · Reviewer: Aiman

Files:
- `client/src/components/TripForm.jsx`
- `client/src/components/ActivityForm.jsx`
- `client/src/components/ItineraryDay.jsx`
- `client/src/pages/TripPlanner.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/trip-planner-ui
# copy the files above from triptales-reference into this repo, then:
git add client/src/components/TripForm.jsx
git add client/src/components/ActivityForm.jsx
git add client/src/components/ItineraryDay.jsx
git add client/src/pages/TripPlanner.jsx
git commit -m "Add trip planner page with day-wise itinerary"
git push -u origin feature/trip-planner-ui
# open the Pull Request on GitHub: title "Trip Planner page with day-wise itinerary", description "Closes #11"
```

### Issue #12 – My Trips page

Branch `feature/my-trips` · Reviewer: Khadija

Files:
- `client/src/components/TripCard.jsx`
- `client/src/pages/MyTrips.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/my-trips
# copy the files above from triptales-reference into this repo, then:
git add client/src/components/TripCard.jsx
git add client/src/pages/MyTrips.jsx
git commit -m "Add my trips page"
git push -u origin feature/my-trips
# open the Pull Request on GitHub: title "My Trips page", description "Closes #12"
```


## Zoya – Destinations · Categories · Admin Dashboard

**Report:** Part 5 (database diagram + 3–5 design decisions)

**Viva – be ready to explain:**
- Schemas for Category and Destination and their validation rules
- What populate() does and where you use it
- How ?search, ?region and ?category build the query
- Why admin routes are protected on both server and client
- How seed.js works

### Issue #6 – Categories API (CRUD, admin only)

Branch `feature/categories-api` · Reviewer: Sania

Files:
- `server/models/Category.js`
- `server/controllers/categoryController.js`
- `server/routes/categoryRoutes.js`

```bash
git checkout main && git pull origin main
git checkout -b feature/categories-api
# copy the files above from triptales-reference into this repo, then:
git add server/models/Category.js
git add server/controllers/categoryController.js
git add server/routes/categoryRoutes.js
git commit -m "Add categories api (crud, admin only)"
git push -u origin feature/categories-api
# open the Pull Request on GitHub: title "Categories API (CRUD, admin only)", description "Closes #6"
```

### Issue #7 – Destinations API with search/filter and seed data

Branch `feature/destinations-api` · Reviewer: Aiman

Files:
- `server/models/Destination.js`
- `server/controllers/destinationController.js`
- `server/routes/destinationRoutes.js`
- `server/seed/seed.js`

```bash
git checkout main && git pull origin main
git checkout -b feature/destinations-api
# copy the files above from triptales-reference into this repo, then:
git add server/models/Destination.js
git add server/controllers/destinationController.js
git add server/routes/destinationRoutes.js
git add server/seed/seed.js
git commit -m "Add destinations api with search/filter and seed data"
git push -u origin feature/destinations-api
# open the Pull Request on GitHub: title "Destinations API with search/filter and seed data", description "Closes #7"
```

### Issue #15 – Admin Dashboard: destination and category management

Branch `feature/admin-dashboard` · Reviewer: Nimra

Files:
- `server/controllers/adminController.js`
- `server/routes/adminRoutes.js`
- `client/src/components/DestinationForm.jsx`
- `client/src/components/CategoryManager.jsx`
- `client/src/pages/AdminDashboard.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/admin-dashboard
# copy the files above from triptales-reference into this repo, then:
git add server/controllers/adminController.js
git add server/routes/adminRoutes.js
git add client/src/components/DestinationForm.jsx
git add client/src/components/CategoryManager.jsx
git add client/src/pages/AdminDashboard.jsx
git commit -m "Add admin dashboard"
git push -u origin feature/admin-dashboard
# open the Pull Request on GitHub: title "Admin Dashboard: destination and category management", description "Closes #15"
```


## Khadija – Team Lead · Authentication · Deployment

**Report:** Part 1 (title page), Part 3 (links and demo logins), Part 6 (who did what + PR links)

**Viva – be ready to explain:**
- How bcrypt hashing and JWT work in your login
- What protect and adminOnly middleware do (401 vs 403)
- How AuthContext, useAuth and localStorage keep the user logged in after refresh
- How ProtectedRoute/AdminRoute work
- How CORS and environment variables are set on Render and Vercel

### Issue #1 – Project setup: repo, folders, config and README

Branch `docs/project-setup` · Reviewer: Zoya

Files:
- `.gitignore`
- `README.md`
- `docs/TEAM_TASKS.md`
- `docs/ISSUES.md`
- `scripts/create-issues.sh`
- `server/package.json`
- `server/.env.example`
- `client/package.json`
- `client/vite.config.js`
- `client/index.html`
- `client/.env.example`
- `client/vercel.json`

```bash
git checkout main && git pull origin main
git checkout -b docs/project-setup
# copy the files above from triptales-reference into this repo, then:
git add .gitignore
git add README.md
git add docs/TEAM_TASKS.md
git add docs/ISSUES.md
git add scripts/create-issues.sh
git add server/package.json
git add server/.env.example
git add client/package.json
git add client/vite.config.js
git add client/index.html
git add client/.env.example
git add client/vercel.json
git commit -m "Add project setup"
git push -u origin docs/project-setup
# open the Pull Request on GitHub: title "Project setup: repo, folders, config and README", description "Closes #1"
```

### Issue #4 – Authentication API: User model, register, login, JWT, role middleware

Branch `feature/auth-backend` · Reviewer: Nimra

Files:
- `server/server.js`
- `server/config/db.js`
- `server/models/User.js`
- `server/middleware/auth.js`
- `server/controllers/authController.js`
- `server/routes/authRoutes.js`

```bash
git checkout main && git pull origin main
git checkout -b feature/auth-backend
# copy the files above from triptales-reference into this repo, then:
git add server/server.js
git add server/config/db.js
git add server/models/User.js
git add server/middleware/auth.js
git add server/controllers/authController.js
git add server/routes/authRoutes.js
git commit -m "Add authentication api"
git push -u origin feature/auth-backend
# open the Pull Request on GitHub: title "Authentication API: User model, register, login, JWT, role middleware", description "Closes #4"
```

### Issue #5 – Auth frontend: AuthContext, useAuth, Login, Register, protected routes

Branch `feature/auth-frontend` · Reviewer: Aiman

Files:
- `client/src/context/AuthContext.jsx`
- `client/src/hooks/useAuth.js`
- `client/src/pages/Login.jsx`
- `client/src/pages/Register.jsx`
- `client/src/components/ProtectedRoute.jsx`
- `client/src/components/AdminRoute.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/auth-frontend
# copy the files above from triptales-reference into this repo, then:
git add client/src/context/AuthContext.jsx
git add client/src/hooks/useAuth.js
git add client/src/pages/Login.jsx
git add client/src/pages/Register.jsx
git add client/src/components/ProtectedRoute.jsx
git add client/src/components/AdminRoute.jsx
git commit -m "Add auth frontend"
git push -u origin feature/auth-frontend
# open the Pull Request on GitHub: title "Auth frontend: AuthContext, useAuth, Login, Register, protected routes", description "Closes #5"
```

### Issue #17 – App routing and providers (main.jsx, App.jsx)

Branch `feature/app-routing` · Reviewer: Sania

Files:
- `client/src/main.jsx`
- `client/src/App.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/app-routing
# copy the files above from triptales-reference into this repo, then:
git add client/src/main.jsx
git add client/src/App.jsx
git commit -m "Add app routing and providers (main.jsx, app.jsx)"
git push -u origin feature/app-routing
# open the Pull Request on GitHub: title "App routing and providers (main.jsx, App.jsx)", description "Closes #17"
```

### Issue #18 – Deployment (Atlas, Render, Vercel) and final README

Branch `feature/deployment` · Reviewer: Aiman

Files:
- `README.md`

```bash
git checkout main && git pull origin main
git checkout -b feature/deployment
# copy the files above from triptales-reference into this repo, then:
git add README.md
git commit -m "Add deployment (atlas, render, vercel) and final readme"
git push -u origin feature/deployment
# open the Pull Request on GitHub: title "Deployment (Atlas, Render, Vercel) and final README", description "Closes #18"
```


## Aiman – Explore · Destination Details · Favourites

**Report:** Part 7 (AI use, half a page) and Part 8 (print and fill the marking rubric form)

**Viva – be ready to explain:**
- Favorite schema and the unique index
- How FavoritesContext shares data across components
- How the debounced search and filters call the API
- How props flow from Explore to DestinationCard to FavoriteButton
- How DestinationDetails loads data with useParams + useFetch

### Issue #9 – Favourites API and FavoritesContext

Branch `feature/favorites-api` · Reviewer: Nimra

Files:
- `server/models/Favorite.js`
- `server/controllers/favoriteController.js`
- `server/routes/favoriteRoutes.js`
- `client/src/context/FavoritesContext.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/favorites-api
# copy the files above from triptales-reference into this repo, then:
git add server/models/Favorite.js
git add server/controllers/favoriteController.js
git add server/routes/favoriteRoutes.js
git add client/src/context/FavoritesContext.jsx
git commit -m "Add favourites api and favoritescontext"
git push -u origin feature/favorites-api
# open the Pull Request on GitHub: title "Favourites API and FavoritesContext", description "Closes #9"
```

### Issue #13 – Explore Destinations with search and filters

Branch `feature/explore-page` · Reviewer: Sania

Files:
- `client/src/components/SearchFilterBar.jsx`
- `client/src/components/DestinationCard.jsx`
- `client/src/components/FavoriteButton.jsx`
- `client/src/pages/Explore.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/explore-page
# copy the files above from triptales-reference into this repo, then:
git add client/src/components/SearchFilterBar.jsx
git add client/src/components/DestinationCard.jsx
git add client/src/components/FavoriteButton.jsx
git add client/src/pages/Explore.jsx
git commit -m "Add explore destinations with search and filters"
git push -u origin feature/explore-page
# open the Pull Request on GitHub: title "Explore Destinations with search and filters", description "Closes #13"
```

### Issue #14 – Destination Details and Favourites pages

Branch `feature/details-favorites` · Reviewer: Khadija

Files:
- `client/src/pages/DestinationDetails.jsx`
- `client/src/pages/Favorites.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/details-favorites
# copy the files above from triptales-reference into this repo, then:
git add client/src/pages/DestinationDetails.jsx
git add client/src/pages/Favorites.jsx
git commit -m "Add destination details and favourites pages"
git push -u origin feature/details-favorites
# open the Pull Request on GitHub: title "Destination Details and Favourites pages", description "Closes #14"
```


## Nimra – UI/UX Theme · Shared Components · Budget Calculator · Error Handling

**Report:** Part 2 (signed proposal), final report compile, presentation slides (4–5)

**Viva – be ready to explain:**
- How the central error handler maps errors to status codes
- How validate middleware and express-validator work
- How api.js adds the token and reads VITE_API_URL
- How useFetch works (state, effect, cleanup)
- CSS variables, responsive navbar and the budget calculation

### Issue #2 – Design system: theme.css, Navbar, Footer and feedback components

Branch `feature/ui-theme` · Reviewer: Khadija

Files:
- `client/src/styles/theme.css`
- `client/src/components/Navbar.jsx`
- `client/src/components/Footer.jsx`
- `client/src/components/Loader.jsx`
- `client/src/components/Alert.jsx`
- `client/src/components/EmptyState.jsx`
- `client/src/components/ConfirmModal.jsx`
- `client/src/components/FormField.jsx`
- `client/src/context/ToastContext.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/ui-theme
# copy the files above from triptales-reference into this repo, then:
git add client/src/styles/theme.css
git add client/src/components/Navbar.jsx
git add client/src/components/Footer.jsx
git add client/src/components/Loader.jsx
git add client/src/components/Alert.jsx
git add client/src/components/EmptyState.jsx
git add client/src/components/ConfirmModal.jsx
git add client/src/components/FormField.jsx
git add client/src/context/ToastContext.jsx
git commit -m "Add design system"
git push -u origin feature/ui-theme
# open the Pull Request on GitHub: title "Design system: theme.css, Navbar, Footer and feedback components", description "Closes #2"
```

### Issue #3 – Central error handler, validation middleware, api.js and useFetch hook

Branch `feature/error-handling` · Reviewer: Sania

Files:
- `server/middleware/error.js`
- `server/middleware/validate.js`
- `client/src/services/api.js`
- `client/src/hooks/useFetch.js`

```bash
git checkout main && git pull origin main
git checkout -b feature/error-handling
# copy the files above from triptales-reference into this repo, then:
git add server/middleware/error.js
git add server/middleware/validate.js
git add client/src/services/api.js
git add client/src/hooks/useFetch.js
git commit -m "Add central error handler, validation middleware, api.js and usefetch hook"
git push -u origin feature/error-handling
# open the Pull Request on GitHub: title "Central error handler, validation middleware, api.js and useFetch hook", description "Closes #3"
```

### Issue #10 – Budget Calculator page

Branch `feature/budget-calculator` · Reviewer: Zoya

Files:
- `client/src/components/BudgetForm.jsx`
- `client/src/components/BudgetSummary.jsx`
- `client/src/pages/BudgetCalculator.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/budget-calculator
# copy the files above from triptales-reference into this repo, then:
git add client/src/components/BudgetForm.jsx
git add client/src/components/BudgetSummary.jsx
git add client/src/pages/BudgetCalculator.jsx
git commit -m "Add budget calculator page"
git push -u origin feature/budget-calculator
# open the Pull Request on GitHub: title "Budget Calculator page", description "Closes #10"
```

### Issue #16 – Home page and 404 page

Branch `feature/home-404` · Reviewer: Zoya

Files:
- `client/src/pages/Home.jsx`
- `client/src/pages/NotFound.jsx`

```bash
git checkout main && git pull origin main
git checkout -b feature/home-404
# copy the files above from triptales-reference into this repo, then:
git add client/src/pages/Home.jsx
git add client/src/pages/NotFound.jsx
git commit -m "Add home page and 404 page"
git push -u origin feature/home-404
# open the Pull Request on GitHub: title "Home page and 404 page", description "Closes #16"
```


## Reviewing a pull request (each member does this at least twice)

1. Open the PR → Files changed → click the + beside a line to comment.
2. Write real comments, e.g. "Please show the error next to the email field" or "Good use of populate here, it avoids a second query".
3. Review changes → choose Approve → Submit review.
4. The author merges (Merge pull request) and deletes the branch, then `git checkout main && git pull`.

## Project requirement checklist (teacher document)

- [x] 20 components in `client/src/components`, 11 pages in `client/src/pages` (10 real pages + 404)
- [x] Props, useState, useEffect, useContext (Auth, Favorites, Toast), custom hooks `useAuth`, `useFetch`
- [x] React Router with protected routes and admin route, 404 page
- [x] Controlled forms with validation messages, map() lists with keys, search/filter
- [x] `services/api.js` with `VITE_API_URL` and Authorization header, token in localStorage
- [x] Usability: responsive, loaders, toasts, confirm delete, empty states, active nav link, labels, accessibility
- [x] REST API with status codes; folders routes/controllers/models/middleware
- [x] bcrypt + JWT; protect + adminOnly role middleware
- [x] CRUD for 3 collections (+ favourites), search via query, validation, central error handler, no passwords returned
- [x] `.env.example`, CORS only for CLIENT_URL
- [x] MongoDB Atlas, 5 collections, Mongoose validation, ref + populate, timestamps
- [ ] Deploy (Render + Vercel + Atlas) and put links in README and report
- [ ] GitHub: issues, own branches, 2+ PRs and 2+ reviews each
