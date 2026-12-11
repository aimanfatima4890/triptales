# TripTales – GitHub Issues

Create these issues (use `scripts/create-issues.sh` or copy by hand). Each issue = one branch = one pull request. Put `Closes #N` in the PR description so the issue closes when the PR is merged.

## Issue #1: Project setup: repo, folders, config and README

- **Assignee:** Khadija  
- **Reviewer:** Zoya  
- **Branch:** `docs/project-setup`  
- **Labels:** devops

Create the group repository, add all members and the instructor, protect main, add project configuration files and README.

**Files:**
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

**Acceptance criteria:**
- [ ] Repo has all 4 teammates + instructor as collaborators
- [ ] main requires a PR + 1 approval
- [ ] .env is in .gitignore and .env.example files exist
- [ ] README explains how to run server and client

**What the reviewer should check (write real comments):**
- No secrets in any file
- package.json scripts: dev/start/seed (server) and dev/build (client)
- vercel.json rewrite is present

## Issue #2: Design system: theme.css, Navbar, Footer and feedback components

- **Assignee:** Nimra  
- **Reviewer:** Khadija  
- **Branch:** `feature/ui-theme`  
- **Labels:** frontend,ui

Teal + sunset-orange travel theme with CSS variables, responsive navbar (hamburger menu on mobile, active link highlight), footer, loader, alert, empty state, confirm modal, form field with label/error, and toast messages.

**Files:**
- `client/src/styles/theme.css`
- `client/src/components/Navbar.jsx`
- `client/src/components/Footer.jsx`
- `client/src/components/Loader.jsx`
- `client/src/components/Alert.jsx`
- `client/src/components/EmptyState.jsx`
- `client/src/components/ConfirmModal.jsx`
- `client/src/components/FormField.jsx`
- `client/src/context/ToastContext.jsx`

**Acceptance criteria:**
- [ ] Navbar becomes a menu on 375px screens
- [ ] Current page is highlighted (NavLink)
- [ ] Every form field has a label and shows its error next to it
- [ ] Confirm modal asks Are you sure? and closes with Esc

**What the reviewer should check (write real comments):**
- Colours come only from CSS variables
- Buttons are real <button> elements and keyboard-friendly
- Text contrast is readable

## Issue #3: Central error handler, validation middleware, api.js and useFetch hook

- **Assignee:** Nimra  
- **Reviewer:** Sania  
- **Branch:** `feature/error-handling`  
- **Labels:** backend,frontend

ONE central error-handling middleware and a validation middleware on the server; Axios instance with VITE_API_URL and Authorization header on the client; reusable useFetch custom hook.

**Files:**
- `server/middleware/error.js`
- `server/middleware/validate.js`
- `client/src/services/api.js`
- `client/src/hooks/useFetch.js`

**Acceptance criteria:**
- [ ] Errors always return JSON { message }
- [ ] Mongoose validation, duplicate key, bad id and JWT errors are mapped to 400/404/401
- [ ] api.js reads import.meta.env.VITE_API_URL and sends the token
- [ ] useFetch returns data, loading, error, reload

**What the reviewer should check (write real comments):**
- No hard-coded localhost in api.js
- useEffect in useFetch has a correct dependency array and cleans up

## Issue #4: Authentication API: User model, register, login, JWT, role middleware

- **Assignee:** Khadija  
- **Reviewer:** Nimra  
- **Branch:** `feature/auth-backend`  
- **Labels:** backend

Express server, MongoDB Atlas connection, User schema with validation and bcrypt hashing, register/login/me endpoints, protect and adminOnly middleware, CORS limited to CLIENT_URL.

**Files:**
- `server/server.js`
- `server/config/db.js`
- `server/models/User.js`
- `server/middleware/auth.js`
- `server/controllers/authController.js`
- `server/routes/authRoutes.js`

**Acceptance criteria:**
- [ ] Passwords are hashed with bcrypt and never returned
- [ ] Login returns a JWT
- [ ] 401 for missing token, 403 for non-admin
- [ ] CORS allows only CLIENT_URL
- [ ] User schema has timestamps and unique email

**What the reviewer should check (write real comments):**
- Registration cannot create an admin
- Error responses use the central handler
- process.env.PORT is used

## Issue #5: Auth frontend: AuthContext, useAuth, Login, Register, protected routes

- **Assignee:** Khadija  
- **Reviewer:** Aiman  
- **Branch:** `feature/auth-frontend`  
- **Labels:** frontend

Context API for user and token, custom useAuth hook, token saved in localStorage so refresh keeps the user logged in, logout clears it, controlled login/register forms with validation, ProtectedRoute and AdminRoute.

**Files:**
- `client/src/context/AuthContext.jsx`
- `client/src/hooks/useAuth.js`
- `client/src/pages/Login.jsx`
- `client/src/pages/Register.jsx`
- `client/src/components/ProtectedRoute.jsx`
- `client/src/components/AdminRoute.jsx`

**Acceptance criteria:**
- [ ] Refreshing the page keeps the user logged in
- [ ] Logged-out users are redirected to Login
- [ ] Non-admins cannot open /admin
- [ ] Submit button is disabled while submitting and typed data is kept after an error

**What the reviewer should check (write real comments):**
- useEffect dependency array is correct
- Validation messages appear next to the field

## Issue #6: Categories API (CRUD, admin only)

- **Assignee:** Zoya  
- **Reviewer:** Sania  
- **Branch:** `feature/categories-api`  
- **Labels:** backend

Category model with unique name and CRUD routes. GET is public; POST, PUT and DELETE are admin only. A category used by a destination cannot be deleted.

**Files:**
- `server/models/Category.js`
- `server/controllers/categoryController.js`
- `server/routes/categoryRoutes.js`

**Acceptance criteria:**
- [ ] GET /api/categories works without login
- [ ] POST/PUT/DELETE return 401/403 for non-admins
- [ ] Deleting a used category returns 400 with a clear message

**What the reviewer should check (write real comments):**
- Status codes 200/201/400/404 are correct
- Validation rules on the route

## Issue #7: Destinations API with search/filter and seed data

- **Assignee:** Zoya  
- **Reviewer:** Aiman  
- **Branch:** `feature/destinations-api`  
- **Labels:** backend

Destination model with ref to Category (populate), CRUD routes, ?search= ?region= ?category= filters, and a seed script that adds categories, 10 destinations and demo user/admin accounts.

**Files:**
- `server/models/Destination.js`
- `server/controllers/destinationController.js`
- `server/routes/destinationRoutes.js`
- `server/seed/seed.js`

**Acceptance criteria:**
- [ ] GET /api/destinations?search=hun returns Hunza Valley
- [ ] Region and category filters work together
- [ ] populate() returns the category name
- [ ] npm run seed creates demo accounts

**What the reviewer should check (write real comments):**
- Regex input is escaped
- Admin-only create/update/delete
- timestamps: true on the schema

## Issue #8: Trips API with itinerary and owner-only access

- **Assignee:** Sania  
- **Reviewer:** Zoya  
- **Branch:** `feature/trips-api`  
- **Labels:** backend

Trip model (refs to User and Destination, embedded itinerary and budget, virtual totalCost and costPerTraveller), CRUD routes, add/remove itinerary activity routes, 403 if the trip belongs to someone else.

**Files:**
- `server/models/Trip.js`
- `server/controllers/tripController.js`
- `server/routes/tripRoutes.js`

**Acceptance criteria:**
- [ ] Users can only see and change their own trips
- [ ] End date before start date is rejected
- [ ] Adding an activity creates the day if needed
- [ ] Removing the last activity removes the empty day

**What the reviewer should check (write real comments):**
- populate() used for destination
- All routes behind protect middleware

## Issue #9: Favourites API and FavoritesContext

- **Assignee:** Aiman  
- **Reviewer:** Nimra  
- **Branch:** `feature/favorites-api`  
- **Labels:** backend,frontend

Favorite model with unique user+destination pair, add/remove/list routes, and a context that shares the favourites list across the app.

**Files:**
- `server/models/Favorite.js`
- `server/controllers/favoriteController.js`
- `server/routes/favoriteRoutes.js`
- `client/src/context/FavoritesContext.jsx`

**Acceptance criteria:**
- [ ] Adding the same favourite twice does not create a duplicate
- [ ] Removing a missing favourite returns 404
- [ ] Favourites list returns populated destinations

**What the reviewer should check (write real comments):**
- Context value is updated without a page reload
- Errors show a toast

## Issue #10: Budget Calculator page

- **Assignee:** Nimra  
- **Reviewer:** Zoya  
- **Branch:** `feature/budget-calculator`  
- **Labels:** frontend

Enter transportation, accommodation, food and activity costs; total cost and cost per traveller update automatically; logged-in users can load a trip and save the budget to it.

**Files:**
- `client/src/components/BudgetForm.jsx`
- `client/src/components/BudgetSummary.jsx`
- `client/src/pages/BudgetCalculator.jsx`

**Acceptance criteria:**
- [ ] Totals update while typing
- [ ] Negative numbers show an error
- [ ] Budget saves to the chosen trip with a success message

**What the reviewer should check (write real comments):**
- Controlled inputs
- No NaN shown for empty fields

## Issue #11: Trip Planner page with day-wise itinerary

- **Assignee:** Sania  
- **Reviewer:** Aiman  
- **Branch:** `feature/trip-planner-ui`  
- **Labels:** frontend

Create/edit a trip (name, destination, dates, travellers) with validation, then add and remove activities day by day.

**Files:**
- `client/src/components/TripForm.jsx`
- `client/src/components/ActivityForm.jsx`
- `client/src/components/ItineraryDay.jsx`
- `client/src/pages/TripPlanner.jsx`

**Acceptance criteria:**
- [ ] End date before start date shows an error
- [ ] Activity day list matches the trip length
- [ ] Removing an activity asks for confirmation
- [ ] Empty itinerary shows a message

**What the reviewer should check (write real comments):**
- useEffect/useFetch dependencies
- Props passed from parent to child, no duplicated UI

## Issue #12: My Trips page

- **Assignee:** Sania  
- **Reviewer:** Khadija  
- **Branch:** `feature/my-trips`  
- **Labels:** frontend

List saved trips with search, edit, budget link and delete with confirmation. Shows loader, error and empty state.

**Files:**
- `client/src/components/TripCard.jsx`
- `client/src/pages/MyTrips.jsx`

**Acceptance criteria:**
- [ ] Search filters the list
- [ ] Delete asks Are you sure?
- [ ] No trips yet message appears for new users

**What the reviewer should check (write real comments):**
- map() has unique keys
- Success toast after delete

## Issue #13: Explore Destinations with search and filters

- **Assignee:** Aiman  
- **Reviewer:** Sania  
- **Branch:** `feature/explore-page`  
- **Labels:** frontend

Destination cards in a responsive grid, search by name (debounced) and filter by region and category; heart button to favourite.

**Files:**
- `client/src/components/SearchFilterBar.jsx`
- `client/src/components/DestinationCard.jsx`
- `client/src/components/FavoriteButton.jsx`
- `client/src/pages/Explore.jsx`

**Acceptance criteria:**
- [ ] Typing in search updates the list
- [ ] Region and category filters combine
- [ ] No destinations found message appears
- [ ] Logged-out users are sent to login when pressing the heart

**What the reviewer should check (write real comments):**
- Alt text on images
- aria-pressed on the favourite button

## Issue #14: Destination Details and Favourites pages

- **Assignee:** Aiman  
- **Reviewer:** Khadija  
- **Branch:** `feature/details-favorites`  
- **Labels:** frontend

Gallery, description, attractions, activities and estimated costs; Plan a trip button; Favourites page with empty state.

**Files:**
- `client/src/pages/DestinationDetails.jsx`
- `client/src/pages/Favorites.jsx`

**Acceptance criteria:**
- [ ] Images have alt text and thumbnails switch the main photo
- [ ] Plan a trip opens the planner with the destination selected
- [ ] Favourites page updates when a heart is removed

**What the reviewer should check (write real comments):**
- Loader and error with retry
- Unknown id shows an error, not a blank page

## Issue #15: Admin Dashboard: destination and category management

- **Assignee:** Zoya  
- **Reviewer:** Nimra  
- **Branch:** `feature/admin-dashboard`  
- **Labels:** backend,frontend

Admin-only stats, destination table with add/edit/delete, category manager, forms with validation.

**Files:**
- `server/controllers/adminController.js`
- `server/routes/adminRoutes.js`
- `client/src/components/DestinationForm.jsx`
- `client/src/components/CategoryManager.jsx`
- `client/src/pages/AdminDashboard.jsx`

**Acceptance criteria:**
- [ ] Only admins can open /admin and call /api/admin/stats
- [ ] Delete asks for confirmation
- [ ] Form keeps typed data when saving fails
- [ ] Table is readable on mobile

**What the reviewer should check (write real comments):**
- Admin check on the server as well as the client
- Image/attractions/activities saved as arrays

## Issue #16: Home page and 404 page

- **Assignee:** Nimra  
- **Reviewer:** Zoya  
- **Branch:** `feature/home-404`  
- **Labels:** frontend,ui

Hero with search, popular destinations, how-it-works section, and a 404 page with a link back home.

**Files:**
- `client/src/pages/Home.jsx`
- `client/src/pages/NotFound.jsx`

**Acceptance criteria:**
- [ ] Hero search opens Explore with the search term
- [ ] Unknown URL shows the 404 page
- [ ] Layout works at 375px, tablet and desktop

**What the reviewer should check (write real comments):**
- Heading order (h1 then h2)
- Loader/error shown while destinations load

## Issue #17: App routing and providers (main.jsx, App.jsx)

- **Assignee:** Khadija  
- **Reviewer:** Sania  
- **Branch:** `feature/app-routing`  
- **Labels:** frontend

Wire everything together: BrowserRouter, ToastProvider, AuthProvider, FavoritesProvider, all routes, protected and admin routes, 404 route. Merge this after all page PRs.

**Files:**
- `client/src/main.jsx`
- `client/src/App.jsx`

**Acceptance criteria:**
- [ ] At least 6 pages plus 404 work
- [ ] /plan, /my-trips and /favorites need login
- [ ] /admin needs the admin role
- [ ] npm run build succeeds

**What the reviewer should check (write real comments):**
- Provider order: Toast > Auth > Favorites
- Wildcard route is last

## Issue #18: Deployment (Atlas, Render, Vercel) and final README

- **Assignee:** Khadija  
- **Reviewer:** Aiman  
- **Branch:** `feature/deployment`  
- **Labels:** devops,docs

Deploy API on Render and client on Vercel, set env variables, run the seed once, test everything on the live site and phone, and add live links and demo logins to the README.

**Files:**
- `README.md`

**Acceptance criteria:**
- [ ] Live front-end and API work
- [ ] Refreshing any page on Vercel works
- [ ] README has both live links + demo user and admin logins
- [ ] .env is not in the repo

**What the reviewer should check (write real comments):**
- CLIENT_URL on Render equals the Vercel URL
- VITE_API_URL ends with /api
