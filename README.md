# Express JWT Authentication API

A simple Express.js authentication example with MongoDB, JWT access tokens, refresh tokens stored in cookies, and protected routes.

## Features

- User registration
- User login with JWT access token
- Refresh token rotation via HTTP-only cookie
- Logout and refresh token invalidation
- Protected route middleware

## Project Structure

- `app.js` - application entry point
- `src/config/db.js` - MongoDB connection setup
- `src/models/usermodel.js` - Mongoose user schema
- `src/routes/auth.routes.js` - authentication routes
- `src/controllers/auth.controller.js` - route handlers
- `src/services/auth.service.js` - authentication logic
- `src/middlewares/auth.middleware.js` - JWT protection middleware
- `src/utils/token.js` - JWT token generation helpers

## Requirements

- Node.js 16+
- MongoDB instance or Atlas cluster

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with the following variables:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority
JWT_ACCESS_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
```

3. Start the server:

```bash
npm start
```

## API Endpoints

### Register

- Endpoint: `POST /api/auth/register`
- Body:
  - `name` (string)
  - `email` (string)
  - `password` (string)

Response:

```json
{
  "message": "User registered",
  "user": {
    "_id": "...",
    "name": "...",
    "email": "..."
  }
}
```

### Login

- Endpoint: `POST /api/auth/login`
- Body:
  - `email` (string)
  - `password` (string)

Response:

```json
{
  "accessToken": "<jwt_access_token>"
}
```

The refresh token is stored in a secure HTTP-only cookie named `refreshToken`.

### Refresh Token

- Endpoint: `POST /api/auth/refresh`
- Uses the `refreshToken` cookie to generate a new access token.

Response:

```json
{
  "accessToken": "<new_jwt_access_token>"
}
```

### Logout

- Endpoint: `POST /api/auth/logout`
- Clears the refresh token cookie and invalidates the stored refresh token.

Response:
- `200 OK` on success

### Protected Route

- Endpoint: `GET /protected`
- Header:
  - `Authorization: Bearer <accessToken>`

Response:

```json
{
  "message": "Protected route accessed"
}
```

## Authentication Flow

1. User registers with `POST /api/auth/register`.
2. User logs in with `POST /api/auth/login` and receives an access token.
3. The refresh token is stored in an HTTP-only cookie.
4. Use `POST /api/auth/refresh` to request a new access token when the original expires.
5. Use `POST /api/auth/logout` to revoke the refresh token.

## Notes

- Access tokens are sent in the `Authorization` header.
- Refresh tokens are stored in cookies for improved security.
- The middleware in `src/middlewares/auth.middleware.js` protects routes by verifying the access token.

## Troubleshooting

- Verify `.env` values are correct.
- Make sure MongoDB is reachable from your application.
- If login fails, ensure the user exists and the password is correct.
