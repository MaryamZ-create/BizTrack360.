# BizTrack360 – Frontend Application

## Project Overview
BizTrack360 is a business management application designed to provide a role-based workspace for managing business activities.

This frontend application is developed using React and Vite. It provides a login page, dashboard, navigation, and task management interface.

## Technologies Used
- React
- JavaScript
- Vite
- React Router DOM
- CSS
- REST API integration

## Implemented Features

### 1. Authentication
- Login page with email and password validation.
- Integration with the backend login API.
- JWT token storage using localStorage.
- Role-aware user interface.

### 2. Dashboard
- Dashboard layout with sidebar navigation.
- User welcome section.
- Navigation for different business modules.

### 3. Task Management
- Integration with backend task APIs.
- Display of assigned tasks for employees.
- Display of all tasks for authorized management roles.
- Task creation and assignment.
- Task status updates.
- Task progress display.

### 4. Additional Modules
The following modules currently contain sample/demo data:
- Meetings
- KPI & Performance
- Finance
- Documents
- Notifications
- Reports

## Project Structure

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

## Installation and Setup

### Requirements
- Node.js
- npm
- Backend server running

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API URL

Create a `.env` file inside the `frontend-app` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

The backend must also be running for authentication and task management features to work.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production files |
| `npm run lint` | Check code using ESLint |
| `npm run preview` | Preview production build |

## Development Status

The frontend foundation, role-aware navigation, login integration, and task management API integration have been implemented.

Other modules currently use sample/demo data and require further backend integration.

## GitHub Branch

Frontend development is maintained on the `frontend` branch.

