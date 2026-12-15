# Estanovo — Backend

## Overview

Estanovo is a property maintenance management platform designed to streamline maintenance operations, centralize maintenance requests, and improve communication between property managers, tenants, and maintenance providers.

This repository contains the backend RESTful API for the Estanovo application.

## Current Features

- Express server configuration
- RESTful API foundation
- Environment variable management
- CORS configuration
- HTTP security headers
- Automated server restarts during development
- ESLint and Prettier configuration

## Planned Features

- User registration and authentication
- Role-based access control
- Property management
- Maintenance request creation and tracking
- Maintenance request assignment
- Request status and priority management
- Centralized database management
- Secure API endpoints
- Request validation and error handling

## Technology Stack

### Backend

- Node.js
- Express.js
- JavaScript (ES6+)
- CommonJS

### Database (Planned)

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

MongoDB will be required once database integration is implemented.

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

Start the development server:

```bash
npm run dev
```

The API will be available at:

http://localhost:3000

## Environment Variables

Create a `.env` file in the root directory of the backend project using the provided `.env.example` file.

| Variable | Description         | Default |
| -------- | ------------------- | ------- |
| `PORT`   | Backend server port | `3000`  |

Private environment variables and sensitive credentials must never be committed to version control.

Additional environment variables will be documented as database integration and authentication are implemented.

## API Endpoints

| Method | Endpoint | Description                      |
| ------ | -------- | -------------------------------- |
| GET    | `/`      | Returns the API welcome response |

Additional API endpoints will be documented as development progresses.

## Available Scripts

| Command          | Description                               |
| ---------------- | ----------------------------------------- |
| `npm start`      | Start the backend server                  |
| `npm run dev`    | Start the development server with Nodemon |
| `npm run lint`   | Check code quality using ESLint           |
| `npm run format` | Format project files using Prettier       |

## Project Structure

```text
estanovo-backend/
├── config/
├── controllers/
├── errors/
├── middlewares/
├── models/
├── routes/
├── utils/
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

Empty directories will be populated as development progresses.

## Security

The backend currently includes:

- HTTP security headers using Helmet
- Restricted cross-origin requests using CORS
- Environment variable management using dotenv
- Protection of private configuration files through `.gitignore`

Password hashing, JWT authentication, role-based authorization, request validation, and API rate limiting will be implemented in upcoming development stages.

## Related Repository

The frontend application is built using React and Vite.

[Estanovo Frontend Repository](https://github.com/Zavior0625/estanovo-frontend)

## Development Status

Currently under active development.

The initial backend infrastructure has been completed, including Express server configuration, environment variable management, security middleware, dependency management, and code quality tools.

Database integration, authentication, authorization, property management, and maintenance request management will be implemented in upcoming development stages.

## Author

Auzam Awan — Software Developer

## Project

Estanovo — Property Maintenance Management Platform
