# BizTrack360 – Business Management Platform

BizTrack360 is a comprehensive web-based business management platform designed to centralize organizational processes, including stakeholder management, task allocation, meetings, performance monitoring, financial records, document management, notifications, and activity logging.

This repository contains the frontend and backend components developed as part of the Software Construction project.

## Project Overview

The platform provides a role-based dashboard and RESTful backend APIs to support business operations.

The frontend is built using React and Vite. The backend uses Node.js, Express.js, and MySQL with a layered architecture.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- React Router DOM
- REST API Integration

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- cors
- multer

## User Roles

- Administrator
- Business Owner
- Manager
- Employee
- Investor

## Frontend Features

### Week 1 – Frontend Foundation
- React application setup using Vite.
- Login page and form validation.
- Role-based dashboard layout.
- Sidebar navigation and routing.
- Responsive base styling.

### Week 2 – Core Modules
- Task management interface.
- Create and assign tasks.
- Update task status and progress.
- Meetings list and meeting creation.
- Login, tasks, and meetings API integration.

### Week 3 – Integration and Refinement
- Dashboard metrics connected to task and meeting data.
- Recent tasks and upcoming meetings.
- Task search and status filtering.
- Session persistence using local storage.
- Responsive layout improvements.
- Loading, error, and empty-state handling.

### Frontend API Configuration

Create a `.env` file inside the `frontend-app` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

The backend server must be running for API-connected features to work.

### Frontend Installation and Run

Open a terminal inside `frontend-app` and run:

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

### Frontend Project Structure

```text
frontend-app/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Frontend Implementation Notes

The login, task management, meeting management, and dashboard task/meeting summaries are connected to backend APIs.

The KPI, Finance, Documents, Notifications, and Reports sections currently provide frontend demonstration interfaces and are not claimed as fully backend-integrated.

## Backend Project Structure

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

## Backend Prerequisites

- Node.js and npm
- MySQL Server
- Git

## Backend Installation and Setup

Install dependencies:

```bash
npm install
```

On Windows PowerShell:

```powershell
npm.cmd install
```

Create the database:

```sql
CREATE DATABASE biztrack360;
USE biztrack360;
```

Import the database schema and seed data:

```bash
mysql -u YOUR_DB_USER -p biztrack360 < database/schema.sql
mysql -u YOUR_DB_USER -p biztrack360 < database/seed.sql
```

Create a `.env` file in the backend project root using `.env.example` as a reference.

Example configuration:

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

### Start the Backend Server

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
- Document access is restricted according to ownership and user roles.

PDF signature validation is a basic file-format check and is not a substitute for full malware scanning.

## Authentication and Authorization

The backend uses JWT-based authentication.

Role-based middleware restricts access to protected resources. Resource queries also apply business and ownership restrictions where required.

Passwords are hashed using bcryptjs.

## CORS Configuration

Cross-Origin Resource Sharing is configured using the `cors` middleware.

Allowed frontend origins are controlled through:

```env
FRONTEND_ORIGINS=http://localhost:5173
```

Multiple origins can be supplied as comma-separated values.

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

## License

This project is licensed under ISC as specified in `package.json`.