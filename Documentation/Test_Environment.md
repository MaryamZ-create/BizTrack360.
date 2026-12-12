# BizTrack360 — Test Environment Record

## 1. Project stack

| Layer          | Technology           | Configuration                                 |
| -------------- | -------------------- | --------------------------------------------- |
| Frontend       | React.js             | Project frontend; detailed UI testing pending |
| Backend        | Node.js / Express.js | Local development server                      |
| Database       | MySQL                | Database: `biztrack360`                       |
| Repository     | GitHub               | `MaryamZ-create/BizTrack360`                  |
| Working branch | Git                  | `testing-docs`                                |

## 2. Tester environment record

| Item                | Value                   |
| ------------------- | ----------------------- |
| Tester              | Noor Fatima             |
| Test period         | Week 1                  |
| Operating system    | Windows                 |
| Code editor         | Visual Studio Code      |
| Backend run command | `npm.cmd start`         |
| Backend port        | 5000                    |
| API base URL        | `http://localhost:5000` |
| Health endpoint     | `GET /health`           |
| Health check        | Successfully verified   |
| Database client     | MySQL Workbench         |
| Database name       | `biztrack360`           |
| API testing tool    | Thunder Client          |
| Repository branch   | `testing-docs`          |
| Test data           | Synthetic test data     |
| Build / commit ID   | Not recorded            |

## 3. Database environment

- Database: `biztrack360`
- Database management tool: MySQL Workbench
- Tables identified: 12
- Seed records identified: 23
- Database constraints and foreign-key relationships were inspected.
- Selected database validation tests were executed successfully.

## 4. Backend environment

- Backend framework: Node.js and Express.js.
- Server was started using `npm.cmd start`.
- Local server port: 5000.
- Health endpoint was checked successfully.
- API requests were executed using Thunder Client.
- Authentication and authorization were tested using Administrator and Employee accounts.
- Task, Meeting, and Notification APIs were tested for selected scenarios.

## 5. Tools

| Tool                 | Purpose                                               |
| -------------------- | ----------------------------------------------------- |
| GitHub               | Source control, branches and documentation management |
| Visual Studio Code   | Code review and documentation editing                 |
| Node.js / Express.js | Backend execution                                     |
| MySQL Workbench      | Database inspection and validation                    |
| Thunder Client       | API request and response testing                      |
| Browser              | Application access and future UI testing              |

## 6. Required setup information still pending

- Exact React.js, Node.js, Express.js and MySQL version numbers.
- Frontend start command and complete UI testing setup.
- Build or commit ID used during testing.
- Full browser version information.
- Complete integration testing instructions.

These details should be confirmed before final system and frontend testing.

## 7. Safety and data handling

- `.env` files, passwords, API keys, tokens, and database credentials must not be committed.
- Synthetic or team-approved test records should be used.
- Real customer, employee, or financial information must not be included in screenshots or test documentation.
- Evidence should be stored in the project-approved location without exposing confidential information.

## 8. Environment readiness

**Status: Backend and database testing environment successfully used.**

The local backend server and database were available for selected tests. API and database testing was completed for the documented scenarios.

Frontend UI testing and full integration testing remain pending. Exact software versions and build identification also remain to be recorded.
