# API-SecLab updated frontend + backend

This update is based on the supplied `api-seclab-frontend.zip` and the Spring Boot backend project previously supplied in this conversation.

## What changed

### Frontend
- Removed fake dashboard progress and fake recent activity.
- Dashboard now reads `/api/dashboard`; failed requests show an error instead of invented progress.
- Profile now reads `/api/profile` and displays the account email and actual account creation date returned by the backend.
- Profile achievements are earned only when the backend says they are earned. Skills default to 0 until real skill scoring is implemented.
- Removed hardcoded assignment examples. Since assignment persistence/API is not part of the current backend scope, the assignments page displays an empty state instead of fabricated submissions.
- Removed local demo fallbacks from theory and lab pages. The seeded MySQL content is the source of truth.
- Removed demo flag validation from the lab detail page. Flag submissions are validated only by Spring Boot.

### Backend
- `/api/dashboard` calculates completed labs and recent activity from `user_lab_progress` for the authenticated user.
- Assignment totals/submissions and score are currently 0 because assignment storage/submission is not implemented in this scope.
- `/api/profile` returns the authenticated user's actual account details and persisted lab completion count.
- Successful flag submissions are stored per user; new users have no progress rows and therefore start at zero.
- Theory and lab seed content is inserted when the corresponding tables are empty.

## Run

1. Create the MySQL database (or allow the configured JDBC URL to create it):
   `CREATE DATABASE api_seclab;`
2. Set `DB_PASSWORD` if your MySQL password is not `root`.
3. Set a long random `JWT_SECRET` (at least 32 bytes) before production use.
4. Start backend from `backend/`: `mvn spring-boot:run`
5. Start frontend from `frontend/`: `npm install`, then `npm run dev`

Frontend API base URL: `http://localhost:8080/api`.

## API endpoints used by the frontend

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/dashboard` (JWT required)
- `GET /api/profile` (JWT required)
- `GET /api/theory` and `GET /api/theory/{id}` (JWT required)
- `GET /api/labs` and `GET /api/labs/{id}` (JWT required)
- `POST /api/labs/submit-flag` (JWT required)

`GET /api/assignments` is intentionally not implemented; the frontend treats 404 as no assignments published yet. Add assignment entities and per-user submission records before enabling assignment counts.

## Verification note

The source was updated against the provided frontend API calls and backend DTOs. A full build could not be completed in this environment: Maven is unavailable, and the archived frontend `node_modules` is missing the platform-specific Rolldown native binding. Run the commands above locally to perform the environment-specific build and database integration check.
