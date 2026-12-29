# Digital Upazila MVP

A full-stack academic prototype based on the submitted CSE 3292 startup proposal. It includes:
- Citizen-facing homepage and online application submission
- Generated application tracking IDs and public status lookup
- Citizen complaint submission
- Admin login with role-protected dashboard
- Admin application review and status updates
- Admin notice publishing and deletion
- MongoDB persistence, password hashing, JWT authentication, Helmet, rate limiting

## Requirements
- Node.js 18+
- MongoDB Atlas database or local MongoDB

## Setup
1. Extract the ZIP and open this folder in VS Code.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI`, a long random `JWT_SECRET`, and a strong `ADMIN_PASSWORD` (at least 12 characters).
5. Seed the first admin account:
   ```bash
   npm run seed-admin
   ```
6. Start:
   ```bash
   npm run dev
   ```
7. Open:
   - Citizen portal: http://localhost:5000
   - Admin portal: http://localhost:5000/admin.html
   - API health: http://localhost:5000/api/health

## Admin login
Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from your private `.env` file. The `.env` file is not included in this ZIP. Never publish it to GitHub.

## Main API routes
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Citizen registration |
| POST | `/api/auth/login` | Citizen/admin login |
| POST | `/api/applications` | Submit an application |
| GET | `/api/applications/track/:trackingId` | Public application tracking |
| POST | `/api/complaints` | Submit a complaint |
| GET | `/api/notices` | Public notices |
| GET | `/api/admin/applications` | Admin: list applications |
| PATCH | `/api/admin/applications/:id/status` | Admin: update status |
| GET | `/api/admin/complaints` | Admin: list complaints |
| POST | `/api/admin/notices` | Admin: publish notice |
| DELETE | `/api/admin/notices/:id` | Admin: delete notice |

All `/api/admin/*` routes require a valid JWT for an account with role `admin`.

## Important MVP limitations
- This is a runnable academic prototype, not an officially integrated Bangladesh government service.
- The certificate categories are demonstration workflows. Real certificate issuance, NID verification, birth/death registry integration, payment gateways, SMS/email notifications, file uploads, audit exports and official approval require authorization, additional APIs and deployment configuration.
- The current application form collects applicant name and mobile only. Extend the form and schema for the exact documents and fields your instructor approves.
- The public tracking endpoint returns application status by tracking ID. Avoid storing sensitive personal documents until secure upload, access controls and retention rules are implemented.
- Citizen registration/login API is included. The starter homepage currently offers application submission without forcing sign-in, keeping the classroom demo simple. You can add a citizen account dashboard as a next iteration.

## Suggested demo flow
1. Submit a Citizen Certificate application from the homepage.
2. Copy the generated tracking ID.
3. Open Admin Portal and log in.
4. Change the application from Pending to Under Review, then Approved.
5. Return to the homepage and track the same ID.
6. Publish a notice from Admin Portal and refresh the public homepage.
7. Submit a complaint and show it in the Admin Portal.

## Git safety
Add `.env`, `node_modules/`, and logs to `.gitignore` before pushing to GitHub.
