# OohOkay Admin CRM - Server
Node + Express server with SQLite database for the OohOkay / DataProtect Co. admin CRM.

## Setup
1. `cd server`
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`

The server runs on port 4000 by default.

Seed credentials:
- email: admin@oohokay.com
- password: Password123!

Endpoints:
- POST /api/auth/login {email, password}
- GET /api/dashboard
- GET /api/analytics
- CRUD endpoints for /api/resources, /api/certifications, /api/contents

