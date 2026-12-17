# Estanovo — Backend

**Predict. Plan. Maintain.**

## Overview

Estanovo is a property maintenance management platform designed to streamline maintenance operations, centralize maintenance requests, and improve communication between property managers, tenants, and maintenance providers.

This repository contains the backend RESTful API for the Estanovo application.

The backend follows a modular architecture designed to support maintainability, scalability, security, and future platform expansion.

## Current Features

- Express RESTful API infrastructure
- MongoDB database integration
- Mongoose database models and schema validation
- User registration and authentication
- Secure password hashing using bcrypt
- JSON Web Token (JWT) authentication
- Protected user profile endpoint
- Role-based authorization middleware
- Account activation status verification
- Email normalization and uniqueness enforcement
- Request validation using Celebrate and Joi
- Centralized error handling
- Registration and login rate limiting
- HTTP security headers
- CORS configuration
- Environment variable management and JWT configuration validation
- Automated server restarts during development
- ESLint and Prettier configuration

## Planned Features

- Property creation and management
- Property and organization-level access control
- Maintenance request creation and tracking
- Maintenance request assignment
- Contractor management
- Request status and priority management
- Maintenance scheduling
- Maintenance history
- Dashboard and reporting functionality
- Additional protected API endpoints
- Automated regression testing

## Technology Stack

### Backend

- Node.js
- Express.js
- JavaScript (ES6+)
- CommonJS

### Database

- MongoDB
- Mongoose

### Authentication and Security

- JSON Web Tokens (JWT)
- bcryptjs
- Celebrate / Joi
- Validator
- Helmet
- CORS
- Express Rate Limit
- dotenv

### Development Tools

- ESLint
- Prettier
- Nodemon
- Git
- GitHub

## Getting Started

### Prerequisites

- Node.js (v24 recommended)
- npm
- Git
- MongoDB
- MongoDB Shell (mongosh) for local database inspection

Ensure MongoDB is installed and running before starting the backend server.

### Installation

Clone the repository:

```bash
git clone https://github.com/Zavior0625/estanovo-backend.git
```

Navigate to the project directory:

```bash
cd estanovo-backend
```

Install dependencies:

```bash
npm ci
```

Create a local environment configuration:

```bash
cp .env.example .env
```

Generate a secure JWT secret and replace the placeholder in the local `.env` file:

```bash
node -e 'const fs = require("fs"); const crypto = require("crypto"); const env = fs.readFileSync(".env", "utf8"); fs.writeFileSync(".env", env.replace(/^JWT_SECRET=.*$/m, "JWT_SECRET=" + crypto.randomBytes(64).toString("hex"))); console.log("JWT secret configured successfully");'
```

Verify that MongoDB is running:

```bash
mongosh --eval "db.adminCommand({ ping: 1 })"
```

Start the development server:

```bash
npm run dev
```

The API will be available at:

http://localhost:3000

### Expected Server Startup

```text
Estanovo JWT configuration validated successfully
Estanovo database connected successfully
Estanovo server is running on port 3000
```

## Environment Variables

Create a `.env` file in the root directory of the backend project using the provided `.env.example` file.

| Variable         | Description               | Example                              |
| ---------------- | ------------------------- | ------------------------------------ |
| `PORT`           | Backend server port       | `3000`                               |
| `MONGODB_URI`    | MongoDB connection string | `mongodb://127.0.0.1:27017/estanovo` |
| `JWT_SECRET`     | Secure JWT signing secret | 128-character hexadecimal string     |
| `JWT_EXPIRES_IN` | JWT expiration duration   | `1h`                                 |

The JWT signing secret must be generated securely using 64 random bytes encoded as hexadecimal.

Private environment variables, database credentials, and authentication secrets must never be committed to version control.

The `.env.example` file provides configuration placeholders and may be committed safely.

## API Endpoints

### General

| Method | Endpoint | Authentication | Description                      |
| ------ | -------- | -------------- | -------------------------------- |
| GET    | `/`      | Not required   | Returns the API welcome response |

### Authentication

| Method | Endpoint             | Authentication | Description                               |
| ------ | -------------------- | -------------- | ----------------------------------------- |
| POST   | `/api/auth/register` | Not required   | Register a new user                       |
| POST   | `/api/auth/login`    | Not required   | Authenticate a user and issue a JWT       |
| GET    | `/api/auth/me`       | Required       | Retrieve the authenticated user's profile |

### Register a User

**Endpoint**

```text
POST /api/auth/register
```

**Example request body**

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "ExamplePassword123!"
}
```

**Successful response:** HTTP 201 Created.

Public registration automatically assigns the `tenant` role. Clients cannot assign privileged roles through the registration endpoint.

Passwords are hashed before being stored and are excluded from registration responses.

### Login

**Endpoint**

```text
POST /api/auth/login
```

**Example request body**

```json
{
  "email": "john@example.com",
  "password": "ExamplePassword123!"
}
```

**Successful response:** HTTP 200 OK.

A successful login returns a signed JWT and the authenticated user's information.

The default token expiration is one hour.

### Retrieve Authenticated Profile

**Endpoint**

```text
GET /api/auth/me
```

**Required authorization header**

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Successful response:** HTTP 200 OK.

The endpoint returns the authenticated user's profile without exposing password hashes or authentication tokens.

## User Roles

Estanovo currently supports four user roles.

| Role         | Intended responsibility                        |
| ------------ | ---------------------------------------------- |
| `admin`      | Platform administration and system management  |
| `manager`    | Property and maintenance operations management |
| `tenant`     | Maintenance request submission and tracking    |
| `contractor` | Assigned maintenance work and service updates  |

Public registration assigns the `tenant` role by default.

The backend includes reusable role-based authorization middleware for restricting protected routes.

Property ownership, organization membership, contractor assignment, and resource-level permissions will be implemented alongside the corresponding business functionality.

## Request Validation

Registration and login requests are validated before reaching their respective controllers.

### Registration Validation

| Field       | Requirements                                                     |
| ----------- | ---------------------------------------------------------------- |
| `firstName` | Required string, 2–50 characters                                 |
| `lastName`  | Required string, 2–50 characters                                 |
| `email`     | Required, valid email address                                    |
| `password`  | Required string, minimum 8 characters and maximum 72 UTF-8 bytes |

First and last names are trimmed. Email addresses are trimmed and converted to lowercase.

Passwords are not trimmed or normalized.

Unexpected request fields, including unauthorized role assignments and account activation settings, are rejected.

### Login Validation

- A valid email address is required.
- A password is required.
- Password length restrictions are enforced.
- Email addresses are normalized.
- Unexpected request fields are rejected.
- Invalid credentials and inactive accounts are rejected.

## Error Handling

The backend uses centralized error handling to provide consistent JSON error responses.

### Supported HTTP Status Codes

| Status code | Description                                    |
| ----------- | ---------------------------------------------- |
| 200         | Successful request                             |
| 201         | Resource created successfully                  |
| 400         | Invalid request or validation failure          |
| 401         | Authentication required or invalid credentials |
| 403         | Insufficient permissions                       |
| 404         | Resource not found                             |
| 409         | Resource conflict                              |
| 429         | Too many requests                              |
| 500         | Internal server error                          |

### Example Error Response

```json
{
  "status": "error",
  "message": "Authentication required"
}
```

Unexpected internal errors return a generic error message rather than exposing internal implementation details or stack traces to clients.

## Rate Limiting

Authentication endpoints include rate limiting to reduce repeated authentication attempts and registration abuse.

| Endpoint     | Limit                                  | Time window |
| ------------ | -------------------------------------- | ----------- |
| Registration | 10 requests per IP address             | 15 minutes  |
| Login        | 5 unsuccessful requests per IP address | 15 minutes  |

Successful login requests are excluded from the final login attempt count.

Requests exceeding the configured limits receive HTTP 429.

The current implementation uses in-memory rate limiting. Persistent or distributed rate limiting will be considered before production deployment.

## Available Scripts

| Command                  | Description                                              |
| ------------------------ | -------------------------------------------------------- |
| `npm start`              | Start the backend server                                 |
| `npm run dev`            | Start the development server with Nodemon                |
| `npm run lint`           | Check code quality using ESLint                          |
| `npm run format`         | Format project files using Prettier                      |
| `npx prettier --check .` | Verify project formatting without modifying files        |
| `npm audit`              | Check dependencies for reported security vulnerabilities |

## Project Structure

```text
estanovo-backend/
├── config/
│   ├── db.js
│   └── env.js
├── controllers/
│   └── authController.js
├── errors/
│   ├── AppError.js
│   ├── BadRequestError.js
│   ├── ConflictError.js
│   ├── ForbiddenError.js
│   ├── NotFoundError.js
│   └── UnauthorizedError.js
├── middlewares/
│   ├── auth.js
│   ├── authorize.js
│   ├── errorHandler.js
│   ├── notFound.js
│   ├── rateLimiter.js
│   └── validateAuth.js
├── models/
│   └── User.js
├── routes/
│   └── auth.js
├── utils/
│   └── jwt.js
├── .env.example
├── .gitignore
├── .prettierignore
├── .prettierrc
├── eslint.config.js
├── index.js
├── package-lock.json
├── package.json
└── README.md
```

The project follows a modular backend architecture designed to improve maintainability, scalability, and separation of concerns.

## Security

The backend currently implements the following security measures:

- HTTP security headers using Helmet
- Configured cross-origin access using CORS
- Private environment configuration using dotenv
- JWT configuration validation during server startup
- Secure password hashing using bcrypt with 12 salt rounds
- Password exclusion from default database queries
- JWT authentication using the HS256 signing algorithm
- JWT signature, expiration, issuer, and audience verification
- Protected API routes using authentication middleware
- Role-based authorization middleware
- Account activation status verification
- Request validation using Celebrate and Joi
- Rejection of unauthorized request fields
- Database-level email uniqueness enforcement
- Authentication endpoint rate limiting
- Centralized error handling
- Protection of private configuration files through `.gitignore`

Additional production security measures, including resource-level authorization, permanent token revocation, distributed rate limiting, structured logging, and deployment security, will be addressed in future development stages.

## Testing and Verification

The database and authentication functionality has been verified through manual integration tests and isolated middleware tests.

Completed verification includes:

- MongoDB connectivity
- User schema validation
- Registration and login endpoints
- Password hashing and comparison
- Duplicate email rejection
- Email normalization
- Password length and byte boundaries
- JWT generation and verification
- Expired and tampered token rejection
- Incorrect JWT issuer and audience rejection
- Unauthorized signing algorithm rejection
- Authentication middleware
- Inactive account rejection
- Role-based authorization
- Request body validation
- Authentication endpoint rate limiting
- Centralized error handling
- Complete authentication lifecycle
- Database integrity and temporary test account cleanup

### Code Quality

The Sprint 2 implementation passed the following checks:

- ESLint: zero errors and warnings
- Prettier: all matched files passed formatting verification
- npm audit: zero reported vulnerabilities at the time of verification

A permanent automated regression test suite is planned for future development.

## Related Repository

The frontend application is built using React and Vite.

[Estanovo Frontend Repository](https://github.com/Zavior0625/estanovo-frontend)

## Development Status

Currently under active development.

### Sprint 1 — Project Foundation

Completed:

- Backend infrastructure
- Frontend infrastructure
- Development environment configuration
- Dependency management
- Code quality tools
- GitHub repository initialization

### Sprint 2 — Database and Authentication

Implementation and verification completed:

- MongoDB database integration
- User model and schema
- User registration
- Secure password hashing
- Login and JWT authentication
- Authentication middleware
- Role-based authorization
- Request validation
- Centralized error handling
- Endpoint and security testing
- Database integrity verification

### Next Development Stage

Sprint 3 — Core Property Maintenance Functionality.

Upcoming development will focus on property management, maintenance requests, resource-level permissions, and the core business functionality of the Estanovo platform.

## Author

Auzam Awan — Software Developer

## Project

Estanovo — Property Maintenance Management Platform

**Predict. Plan. Maintain.**
