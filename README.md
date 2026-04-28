# Rental Rides

Rental rides is a backend project for renting bikes and cars with a simple web UI.

## Features

- User authentication (register/login)
- Vehicle management (view, add for owners)
- Booking system
- Role-based access (users and vehicle owners)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env` file (see `.env.example` if available)

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and go to `http://localhost:5000`

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info
- `GET /api/vehicles` - Get all vehicles
- `POST /api/vehicles` - Add vehicle (owner only)
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my` - Get user bookings

## UI Features

The web interface provides:
- User registration and login
- Browse available vehicles
- Book vehicles with date selection
- View booking history
- Vehicle owners can add new vehicles

## Tech Stack

- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT
- Frontend: Vanilla HTML/CSS/JavaScript
