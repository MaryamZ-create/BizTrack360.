# BizTrack360 – Business Management Platform

BizTrack360 is a web-based business management platform designed to centralize organizational activities. It provides task allocation, meeting management, notifications, activity logging, KPI monitoring, financial record management, and document management.

## Project Overview

The backend provides RESTful APIs using Node.js, Express.js, and MySQL. It follows a layered architecture with separate routes, controllers, services, repositories, middleware, and database configuration.

## Technology Stack

- Runtime: Node.js
- Backend Framework: Express.js
- Database: MySQL
- Database Driver: mysql2
- Authentication: JSON Web Tokens (JWT)
- Password Hashing: bcryptjs
- Environment Configuration: dotenv
- Cross-Origin Resource Sharing: cors
- File Upload Handling: multer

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
├── uploads/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- Node.js and npm
- MySQL Server
- Git

## Installation and Setup

### 1. Clone the Backend Branch

```bash
git clone --branch backend --single-branch https://github.com/MaryamZ-create/BizTrack360.git
cd BizTrack360
```

### 2. Install Dependencies

On Windows PowerShell:

```powershell
npm.cmd install
```

On other terminals:

```bash
npm install
```

### 3. Create the Database

Create the database:

```sql
CREATE DATABASE biztrack360;
USE biztrack360;
```

Import the schema and seed data:

```bash
mysql -u YOUR_DB_USER -p biztrack360 < database/schema.sql
mysql -u YOUR_DB_USER -p biztrack360 < database/seed.sql
```

Replace `YOUR_DB_USER` with your configured MySQL username.

### 4. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure these variables:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=biztrack360

JWT_SECRET=your_strong_random_secret

FRONTEND_ORIGINS=http://localhost:5173
```

Generate a strong random JWT secret. Keep `.env` private and never commit it to GitHub.

For multiple frontend origins, separate the URLs with commas.

### 5. Start the Backend Server

On Windows PowerShell:

```powershell
npm.cmd start
```

On other terminals:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

The frontend development origin is:

```text
http://localhost:5173
```

The backend verifies the database connection before starting the server.

## API Documentation

All endpoints require authentication unless stated otherwise. Protected requests must include:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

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

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve accessible tasks |
| GET | `/api/tasks/:id` | Retrieve a task |
| PATCH | `/api/tasks/:id` | Update a task |

### Meeting Management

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

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/notifications` | Retrieve notifications |
| GET | `/api/notifications/unread-count` | Retrieve unread count |
| PATCH | `/api/notifications/read-all` | Mark all notifications as read |
| GET | `/api/notifications/:id` | Retrieve a notification |
| PATCH | `/api/notifications/:id/read` | Mark a notification as read |
| DELETE | `/api/notifications/:id` | Delete a notification |

### Activity Logs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/activity-logs` | Retrieve activity logs |
| GET | `/api/activity-logs/:id` | Retrieve a specific activity log |

Only administrators can access activity log endpoints.

### KPI Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/kpis` | Create a KPI |
| GET | `/api/kpis` | Retrieve accessible KPIs |
| GET | `/api/kpis/:id` | Retrieve a specific KPI |
| PATCH | `/api/kpis/:id` | Update a KPI |

Administrators, business owners, and managers can manage KPI records according to their permissions. Employees and investors have restricted viewing access.

### Financial Records

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/financial-records` | Create a financial record |
| GET | `/api/financial-records` | Retrieve financial records |
| GET | `/api/financial-records/:id` | Retrieve a specific record |
| PATCH | `/api/financial-records/:id` | Update a financial record |
| DELETE | `/api/financial-records/:id` | Delete a financial record |

Administrators, business owners, and managers can manage financial records. Investors have view-only access.

### Document Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/documents/upload` | Upload a PDF document |
| GET | `/api/documents` | Retrieve accessible documents |
| GET | `/api/documents/:id` | Retrieve document metadata |
| GET | `/api/documents/:id/download` | Download a document |
| PATCH | `/api/documents/:id` | Update document metadata |
| DELETE | `/api/documents/:id` | Delete a document |

Document upload requirements:

- PDF files only.
- Maximum file size: 5 MB.
- Multipart form field: `document`.
- Document name: `document_name`.
- Files are stored in the local `uploads/documents/` directory.
- File names are generated using unique identifiers.
- Document access is restricted according to ownership and user roles.

PDF signature validation is performed as a basic file-format check. It is not a substitute for full malware scanning.

## Authentication and Authorization

The backend uses JWT-based authentication.

Supported roles:

- administrator
- business_owner
- manager
- employee
- investor

Role-based middleware restricts access to protected resources. Resource queries also apply business and ownership restrictions where required.

Passwords are hashed using bcryptjs.

## CORS Configuration

Cross-Origin Resource Sharing is configured using the `cors` middleware.

The allowed frontend origins are controlled through:

```env
FRONTEND_ORIGINS=http://localhost:5173
```

Only configured origins are allowed. Multiple origins can be supplied as comma-separated values.

The current development frontend uses Vite on port 5173. A deployment origin can be added when the frontend is deployed.

## Notification Integration

Notifications are generated for important events, including:

- Task assignment.
- Meeting participant invitations.

Authenticated users can retrieve, read, and delete their notifications.

## Activity Logging

The activity logging module records important operations, including:

- Task creation and updates.
- Meeting creation and updates.
- Meeting participant changes.
- KPI creation and updates.
- Financial record creation, updates, and deletion.

Activity logs contain the acting user, action, related entity, details, IP address, and timestamp.

Only administrators can access activity log endpoints.

## Database

The MySQL database includes:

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

## Security and Error Handling

The backend includes:

- JWT authentication.
- Role-based authorization.
- Parameterized SQL queries.
- Business and ownership-based access restrictions.
- Input validation.
- Restricted document uploads.
- Centralized error handling.
- Environment-based secret configuration.
- Configured CORS origins.

Common HTTP status codes:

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

- Keep credentials and secrets in `.env`.
- Use `.env.example` as the environment template.
- Never commit `.env` or other private credentials.
- Do not commit `node_modules/`.
- Uploaded documents are stored locally and excluded from Git.
- Follow the existing layered backend architecture when adding modules.

## Repository

GitHub: https://github.com/MaryamZ-create/BizTrack360

The backend development branch is `backend`.

## License

This project is licensed under ISC as specified in `package.json`.