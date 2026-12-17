
# BizTrack360 – Frontend

## Project Overview
BizTrack360 is a business management system designed to help users manage tasks, meetings, performance information, and business activities through a role-based dashboard.

This repository contains the frontend application developed as part of the Software Construction project.

## Technologies Used
- React
- Vite
- JavaScript
- CSS
- React Router DOM
- REST API Integration

## User Roles
- Administrator
- Business Owner
- Manager
- Employee
- Investor

## Implemented Features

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

## API Configuration

Create a `.env` file inside the `frontend-app` folder:

VITE_API_URL=http://localhost:5000/api

The backend server must be running for API-connected features to work.

## Run the Project

Install dependencies:

npm install

Start the development server:

npm run dev

Create a production build:

npm run build

## Project Structure

frontend-app/
- public/
- src/
  - assets/
  - App.jsx
  - App.css
  - index.css
  - main.jsx
- index.html
- package.json
- vite.config.js
- .env

## Implementation Notes
The login, task management, meeting management, and dashboard task/meeting summaries are connected to backend APIs.

The KPI, Finance, Documents, Notifications, and Reports sections currently provide frontend demonstration interfaces and are not claimed as fully backend-integrated.
