
# BizTrack360 – Business Management Platform

BizTrack360 is a web-based business management platform designed to centralize organizational activities. It provides task allocation, meeting management, notifications, activity logging, stakeholder management, KPI monitoring, financial overview, and document management.

## Project Overview

The backend provides RESTful APIs using Node.js, Express.js, and MySQL. It follows a layered architecture with separate routes, controllers, services, repositories, middleware, and database configuration.

## Technology Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MySQL
- **Database Driver:** mysql2
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcryptjs
- **Environment Configuration:** dotenv

## Project Structure

```text
BizTrack360/
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── ERD.md
│   └── README.md
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

Install the following before running the backend:

- Node.js and npm
- MySQL Server
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MaryamZ-create/BizTrack360.git
cd BizTrack360
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE biztrack360;
```

Select the database:

```sql
USE biztrack360;
```

Import the database schema and seed data from the project root:

```bash
mysql -u YOUR_DB_USER -p biztrack360 < database/schema.sql
mysql -u YOUR_DB_USER -p biztrack360 < database/seed.sql
```

Replace `YOUR_DB_USER` with your configured MySQL username.

### 4. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=biztrack360

JWT_SECRET=your_secure_jwt_secret
```

Use your local database credentials. Keep `.env` private and never commit passwords or secrets to GitHub.

### 5. Start the Backend Server

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

## API Documentation

All endpoints use JSON request and response bodies unless otherwise specified.

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend availability |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Authenticate a user and receive a JWT |

### Protected Routes

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/protected/profile` | Authenticated users |
| GET | `/api/protected/admin` | Administrators only |

### Task Management

All task endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve accessible tasks |
| GET | `/api/tasks/:id` | Retrieve a task |
| PATCH | `/api/tasks/:id` | Update a task |

### Meeting Management

All meeting endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/meetings` | Create a meeting |
| GET | `/api/meetings` | Retrieve meetings |
| GET | `/api/meetings/:id` | Retrieve meeting details |
| PATCH | `/api/meetings/:id` | Update a meeting |
| POST | `/api/meetings/:id/participants` | Add a participant |
| PATCH | `/api/meetings/:id/participants/:userId` | Update participant attendance |
| DELETE | `/api/meetings/:id/participants/:userId` | Remove a participant |

### Notifications

All notification endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications` | Retrieve notifications |
| GET | `/api/notifications/unread-count` | Retrieve unread count |
| PATCH | `/api/notifications/read-all` | Mark all notifications as read |
| GET | `/api/notifications/:id` | Retrieve a notification |
| PATCH | `/api/notifications/:id/read` | Mark a notification as read |
| DELETE | `/api/notifications/:id` | Delete a notification |

### Activity Logs

Activity log endpoints require authentication and administrator authorization.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/activity-logs` | Retrieve activity logs |
| GET | `/api/activity-logs/:id` | Retrieve a specific activity log |

## Authentication and Authorization

The backend uses JSON Web Tokens (JWT) to authenticate users.

For protected API requests, include the token in the HTTP Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Role-based access control restricts operations according to user permissions.

Supported roles include:

- administrator
- business_owner
- manager
- employee
- investor

## Notification Integration

The backend generates notifications for important events, including:

- Task assignment.
- Meeting participant invitations.

Users can retrieve and manage their notifications through the notification API.

## Activity Logging

The activity logging module records important system operations, including:

- Task creation and updates.
- Meeting creation and updates.
- Meeting participant additions, attendance updates, and removals.

Activity logs contain information such as the acting user, action, related entity, details, IP address, and timestamp.

Only administrators can access activity log endpoints.

## Database

The MySQL database contains tables for:

- Users
- Businesses
- Departments
- Tasks
- Meetings
- Meeting Participants
- Notifications
- Activity Logs
- Stakeholders
- KPIs
- Financial Records
- Documents

Database schema, seed data, and ERD documentation are available in the `database/` directory.

## Error Handling

The backend uses centralized error handling and structured JSON responses.

Common HTTP status codes include:

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Access forbidden |
| 404 | Resource not found |
| 500 | Internal server error |

## Development Notes

- Keep credentials and secrets in the local `.env` file.
- Use `.env.example` as the environment configuration template.
- Do not commit `node_modules/` or private environment files.
- Follow the existing layered backend architecture when adding new modules.

## Repository

GitHub: https://github.com/MaryamZ-create/BizTrack360

## License

This project is currently licensed under the ISC license as specified in `package.json`.
