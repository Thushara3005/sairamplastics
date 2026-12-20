# Sairam Plastics

A full-stack product catalogue and inquiry-management platform for Sairam Plastics, an HDPE bottle manufacturer based in Hyderabad, Telangana, India.

## Project Overview

This repository is an npm-workspaces monorepo containing three applications:

| Application | Description | Local URL |
|---|---|---|
| `app/` | Public product catalogue and website | http://localhost:3000 |
| `admin/` | Admin dashboard | http://localhost:3001 |
| `backend/` | Express REST API and database integration | http://localhost:5000 |

## Features

### Public Website
- Browse HDPE bottle products and product details.
- View product sizes, colours and available variants.
- Submit product inquiries and contact forms.
- WhatsApp contact integration.
- Responsive design for desktop and mobile.

### Admin Dashboard
- Admin authentication with credentials and optional Google OAuth.
- Product management.
- Manage product sizes, colours, variants and images.
- Manage customer inquiries and leads.
- Manage carton boxes and user roles.

### Backend
- REST API built with Express and TypeScript.
- MongoDB integration using Prisma ORM.
- JWT authentication and role-based authorization.
- Cloudinary image uploads with a local-development fallback.
- CORS configuration, Helmet security headers and login rate limiting.

## Technology Stack

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Node.js, Express 5, TypeScript
- **Database:** MongoDB
- **ORM:** Prisma
- **Authentication:** NextAuth.js and JWT
- **Image Storage:** Cloudinary

## Project Structure

```text
sairamplastics/
├── app/          # Public Next.js website
├── admin/        # Admin dashboard
├── backend/      # Express API and Prisma schema
├── package.json  # npm workspaces
└── README.md
```

## Prerequisites

- Node.js LTS
- npm
- MongoDB database (MongoDB Atlas recommended)
- Cloudinary account for persistent image storage

## Installation

Clone the repository:

```bash
git clone https://github.com/Thushara3005/sairamplastics.git
cd sairamplastics
```

Install dependencies:

```bash
npm install
```

Create local environment files:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item app/.env.example app/.env.local
Copy-Item admin/.env.example admin/.env.local
```

Configure the environment variables before starting the applications.

Generate the Prisma client:

```bash
npx prisma generate --schema=backend/prisma/schema.prisma
```

## Environment Variables

### Backend — `backend/.env`

| Variable | Description |
|---|---|
| `DATABASE_URL` | MongoDB connection string |
| `PORT` | Backend server port (use `5000`) |
| `ALLOWED_ORIGINS` | Allowed frontend origins, comma-separated |
| `JWT_SECRET` | Strong random JWT signing secret |
| `MAIN_ADMIN_EMAIL` | Email configured for initial superadmin provisioning |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

### Public Website — `app/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Admin — `admin/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXTAUTH_URL=http://localhost:3001
NEXTAUTH_SECRET=your-strong-random-secret
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
MAIN_ADMIN_EMAIL=admin@example.com
NEXT_PUBLIC_STORE_URL=http://localhost:3000
```

Never commit real environment files, passwords, database URLs or API secrets.

## Running the Project

Start the backend:

```bash
npm run dev --workspace=backend
```

Start the public website:

```bash
npm run dev --workspace=app
```

Start the admin dashboard:

```bash
npm run dev --workspace=admin
```

## Build Commands

```bash
npm run build --workspace=backend
npm run build --workspace=app
npm run build --workspace=admin
```

## Deployment Architecture

The three applications should be deployed as separate services.

| Service | Suggested Platform |
|---|---|
| Public website | Vercel |
| Admin dashboard | Vercel |
| Express backend | Render |
| Database | MongoDB Atlas |
| Image storage | Cloudinary |

### Backend Deployment

Deploy the `backend` workspace as a Node.js web service.

Configure the production environment variables:

- `DATABASE_URL`
- `PORT`
- `JWT_SECRET`
- `ALLOWED_ORIGINS`
- Cloudinary credentials

Build and start commands should be configured for the repository's npm workspace structure.

### Frontend Deployment

Deploy `app/` and `admin/` as separate Next.js projects.

Configure their respective environment variables using the deployed backend URL.

For the admin application, also configure `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, and OAuth callback settings if Google sign-in is enabled.

### Production Checklist

- Configure MongoDB Atlas network access and backups.
- Use unique production secrets.
- Configure Cloudinary for persistent image uploads.
- Set the correct CORS origins.
- Verify admin account provisioning and login.
- Test product management, inquiries and image uploads.
- Verify Google OAuth callback URLs if OAuth is enabled.

**Important:** Local filesystem image uploads are not suitable for ephemeral production hosting. Configure Cloudinary for production.

## License

No license has been specified for this project yet.
