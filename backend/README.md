# API-SecLab backend (updated for the supplied React frontend)

## Requirements
- Java 17+
- Maven 3.8+
- MySQL 8+

## Configure and run
Create database `api_seclab` (or allow the configured MySQL account to create it):

```sql
CREATE DATABASE api_seclab;
```

Set the database password in `src/main/resources/application.properties` or environment variable `DB_PASSWORD`. Then run:

```bash
mvn spring-boot:run
```

API base URL: `http://localhost:8080/api`. The supplied frontend Axios client already uses this URL. Vite CORS origin defaults to `http://localhost:5173`.

## Endpoints used by the frontend

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account and return JWT |
| POST | `/api/auth/login` | Authenticate and return JWT |
| GET | `/api/theory` | List OWASP theory modules |
| GET | `/api/theory/{id}` | Read theory content |
| GET | `/api/labs` | List labs |
| GET | `/api/labs/{id}` | Lab details and hints |
| POST | `/api/labs/submit-flag` | Validate a flag and save completion for the authenticated user |
| GET | `/api/dashboard` | Current user's dashboard metrics and recent lab completions |
| GET | `/api/profile` | Current user's profile and achievements |

All endpoints except `/api/auth/**` require `Authorization: Bearer <token>`.

## Data behaviour
- New users have no `user_lab_progress` rows. Their completed lab count, score, streak and achievements therefore begin at zero/empty.
- A correct flag submission inserts one completion row for the authenticated user and lab. Re-submitting a completed flag does not duplicate progress.
- Lab totals are calculated from the seeded lab records. The seed data currently contains five labs, so the dashboard total is five, not a hardcoded ten.
- Ten theory concepts and five labs are inserted only when their respective tables are empty.
- The frontend's Assignments page is currently a hardcoded presentation list and has no submission workflow/API integration. The dashboard reports zero assignment submissions until assignment persistence is implemented. Do not treat the sample `COMPLETED` values in the original frontend as real user progress.
- Streak is calculated from distinct calendar dates on which the user completed labs. A streak starts at zero when there is no completion today or yesterday.
- Profile skills are empty until the application has a real assessment model to calculate them. The backend does not fabricate skill percentages.

## Security notes
- Passwords are BCrypt-hashed.
- Lab flags are not included in lab GET responses.
- Change the development JWT secret and database password before deployment; use HTTPS and an exact production CORS origin.
- The lab vulnerable/hardened URLs describe external learning services. This backend does not implement those separate services.
