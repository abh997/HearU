# HearU

HearU is a full-stack web application with a React + Vite frontend and an Express + MongoDB backend.

## Project Structure

- `CLIENT/` — React frontend application
- `SERVER/` — Node.js backend API with Express and MongoDB

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Input validation and error handling
- CORS protection and environment-based configuration

## Getting Started

### Backend

1. Open a terminal and go to the server folder:
   ```bash
   cd SERVER
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with the following values:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/hearu
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```
4. Start the backend:
   ```bash
   npm run dev
   ```

### Frontend

1. Open a second terminal and go to the client folder:
   ```bash
   cd CLIENT
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```
4. Open the app in your browser at `http://localhost:5174`

## API Endpoints

- `POST /register` — Register a new user
- `POST /login` — Log in and receive a JWT
- `GET /health` — Health check endpoint

## Environment Variables

The backend expects the following environment variables in `SERVER/.env`:

- `PORT` — The port the server listens on
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — Secret used to sign JWT tokens
- `NODE_ENV` — Environment mode (`development` or `production`)

## GitHub Actions

A GitHub Actions workflow is configured to:

- install dependencies for both `CLIENT` and `SERVER`
- build the frontend
- validate backend syntax

## Notes

- Make sure MongoDB is running locally before starting the backend.
- Do not commit the `.env` file to GitHub.
