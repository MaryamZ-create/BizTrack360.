# BizTrack360 — Week 2 Testing Progress Report

## 1. Project Information

- **Project Name:** BizTrack360
- **Testing Phase:** Week 2
- **Testing Type:** Database Testing, API Validation Testing, Role-Based Access Testing, Integration and Performance Testing
- **Tester:** Testing & Documentation Team
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **API Testing Tool:** Thunder Client
- **Database Testing Tool:** MySQL Workbench

## 2. Week 2 Testing Objectives

The objectives of Week 2 were:

- Test KPI and Performance module database operations.
- Verify financial records and calculations.
- Test document management database operations.
- Verify reporting calculations using database records.
- Test activity log operations.
- Validate API input fields and error handling.
- Verify permissions for different user roles.
- Test database-backend integration and performance.
- Identify and document backend issues.

## 3. Testing Activities and Results

### 3.1 KPI and Performance Testing

**Tests performed:**
- Created a valid KPI record.
- Updated KPI actual value and score.
- Tested invalid business and user foreign keys.
- Tested missing KPI name.
- Tested invalid evaluation date.
- Tested negative score.

**Results:**
- Valid insert and update operations succeeded.
- Invalid foreign keys were rejected.
- Missing KPI name was rejected.
- Invalid date was rejected.
- Negative score was accepted by the database.

**Status:** Completed with an issue identified.

### 3.2 Financial Module Testing

**Tests performed:**
- Retrieved existing financial records.
- Verified income, expenses and net balance calculations.
- Inserted and updated financial records.
- Tested invalid record type.
- Tested invalid business ID.
- Tested invalid user ID.

**Verified financial summary:**
- Total Income: PKR 50,000
- Total Expenses: PKR 10,000
- Net Balance: PKR 40,000

**Results:**
- Valid database operations succeeded.
- Invalid record type was rejected.
- Invalid business and user foreign keys were rejected.
- Negative amount rejection had already been verified during Week 1.

**Status:** Completed.

### 3.3 Documents Module Testing

**Tests performed:**
- Retrieved existing document records.
- Tested missing document name.
- Tested invalid business ID.
- Tested invalid owner user ID.
- Tested negative file size.
- Inserted a valid document record.
- Updated document name and version.
- Deleted the test document.

**Results:**
- Valid insert, update and delete operations succeeded.
- Invalid foreign keys were rejected.
- Missing required document name was rejected.
- Negative file size was rejected.

**Status:** Database testing completed. Actual file upload and API permissions were not verified.

### 3.4 Reporting Module Testing

**Tests performed:**
- Retrieved counts from users, tasks, meetings, financial records, KPIs and documents.
- Verified financial summary calculations.
- Verified task status summary.

**Verified task summary:**
- In Progress: 1
- Completed: 1

**Results:**
- Database records were successfully retrieved.
- Financial and task summaries were verified.
- No separate reports table was found.

**Status:** Database-level reporting checks completed. Actual report generation and download API remain unverified.

### 3.5 Activity Logs Testing

**Tests performed:**
- Retrieved existing activity logs.
- Verified action counts.
- Tested invalid user foreign key.
- Inserted and retrieved a valid activity log.
- Deleted the test activity log.

**Results:**
- Valid activity log insertion and retrieval succeeded.
- Invalid user foreign key was rejected.
- Test activity log was cleaned up.

**Status:** Completed.

### 3.6 API Validation Testing

**Endpoint tested:** `POST /api/tasks`

| Test Scenario        | Actual Result               | Status   |
| -------------------- | --------------------------- | -------- |
| Empty task title     | 400 — Task title required   | PASS     |
| Missing description  | 201 — Task created          | PASS     |
| Numeric task title   | 400 — Invalid title         | PASS     |
| Invalid task status  | 400 — Invalid task status   | PASS     |
| Invalid due date     | 400 — Invalid due date      | PASS     |
| Duplicate task title | 201 — Task created          | ACCEPTED |
| Invalid priority     | 400 — Invalid task priority | PASS     |

**Additional observation:**

The API accepted a task without a description. Therefore, description appears to be optional.

Duplicate task titles were accepted. This was not classified as a bug because unique task titles were not established as a requirement.

**DELETE API final verification (Maryam — developer-provided results):**

- 8 DELETE API test cases were executed.
- All 8 test cases passed.
- Authorized manager successfully deleted a task.
- Retrieving the deleted task returned 404 Not Found.
- Employee deletion attempts were rejected with 403 Forbidden.
- Invalid task IDs returned the expected error responses.

**Status:** DELETE API testing completed successfully (8/8 PASS).

### 3.7 Role-Based Access Testing

**Roles available in the database:**
- Administrator
- Employee
- Manager

**Manager tests performed:**

| Test Scenario | Result | Status |
|---|---|---|
| Retrieve tasks (GET) | 200 — Successful | PASS |
| Create task (POST) | Successful | PASS |
| Update task (PATCH) | Successful | PASS |
| Create task with invalid date | 400 — Invalid due date | PASS |
| Delete task (DELETE) | Successful — 200 OK | PASS |

Business Owner and Investor accounts were not available in the database, so their permissions could not be tested.

Administrator and Employee permissions had already been tested during Week 1. Additional DELETE permission scenarios were included in Maryam's final 8-case test results.

### 3.8 Integrated Database-Backend and Performance Testing

**Testing completed by:** Aqdas (Database Team)

**Results shared:**
- Integrated workflows: 4/4 passed.
- Performance queries: 80/80 passed.
- Reported failures: 0.

**Status:** Completed successfully, based on Aqdas's shared testing results.

## 4. Issues Identified

### Issue 1: Negative KPI Score Accepted

- **Module:** KPI and Performance
- **Expected:** Negative KPI scores should be rejected.
- **Actual:** Database accepted a negative score.
- **Status:** Open — Requires backend/database team review.

### Issue 2: DELETE Task API Route Missing

- **Module:** Task Management
- **Endpoint:** `DELETE /api/tasks/:id`
- **Expected:** Authorized users should be able to delete a task.
- **Actual:** The endpoint initially returned `Route not found`.
- **Resolution:** Backend developer addressed the missing DELETE route.
- **Final Verification:** 8 out of 8 DELETE API test cases passed, according to Maryam's shared results.
- **Status:** Resolved.

## 5. Test Data Cleanup

Temporary test records were removed after testing.

- KPI test record removed.
- Finance test records cleaned up.
- Document test record removed.
- Activity log test record removed.
- API validation test tasks removed.
- Manager permission test task ID 5 removed.

## 6. Limitations

- Business Owner and Investor accounts were unavailable.
- Actual document file upload was not tested.
- Actual report generation and download were not tested.
- Negative KPI score validation remains an open issue.
- KPI API permissions could not be tested because a KPI API route/controller was not available in the tested backend.

## 7. Overall Status

Week 2 database testing, API validation, available role-based access checks, and documentation activities were completed.

**Final shared testing results:**
- Database-backend integrated workflows: 4/4 passed (Aqdas's results).
- Performance queries: 80/80 passed (Aqdas's results).
- Task DELETE API: 8/8 test cases passed (Maryam's results).
- The missing DELETE API route issue was resolved.
- Negative KPI score validation remains an open issue.

Some features, including actual document uploads, report generation/download, and permissions for unavailable user roles, remain unverified.

**Week 2 Status:** Testing activities and documentation completed. Reported integration, performance, and DELETE API checks passed. Remaining limitations and the open KPI issue have been documented.
