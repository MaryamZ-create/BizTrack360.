# BizTrack360 — Week 2 Test Cases

## 1. KPI and Performance Module

| Test ID | Test Scenario           | Expected Result          | Actual Result | Status |
| ------- | ----------------------- | ------------------------ | ------------- | ------ |
| KPI-01  | Insert valid KPI        | Record created           | Successful    | PASS   |
| KPI-02  | Update KPI values       | Record updated           | Successful    | PASS   |
| KPI-03  | Invalid business ID     | Foreign key rejection    | Rejected      | PASS   |
| KPI-04  | Invalid user ID         | Foreign key rejection    | Rejected      | PASS   |
| KPI-05  | Missing KPI name        | Required field rejection | Rejected      | PASS   |
| KPI-06  | Invalid evaluation date | Date validation error    | Rejected      | PASS   |
| KPI-07  | Negative KPI score      | Negative score rejected  | Accepted      | FAIL   |

## 2. Financial Module

| Test ID | Test Scenario                 | Expected Result       | Actual Result | Status |
| ------- | ----------------------------- | --------------------- | ------------- | ------ |
| FIN-01  | Retrieve financial records    | Records displayed     | Successful    | PASS   |
| FIN-02  | Calculate total income        | PKR 50,000            | PKR 50,000    | PASS   |
| FIN-03  | Calculate total expenses      | PKR 10,000            | PKR 10,000    | PASS   |
| FIN-04  | Calculate net balance         | PKR 40,000            | PKR 40,000    | PASS   |
| FIN-05  | Insert valid financial record | Record created        | Successful    | PASS   |
| FIN-06  | Invalid record type           | Rejection             | Rejected      | PASS   |
| FIN-07  | Invalid business ID           | Foreign key rejection | Rejected      | PASS   |
| FIN-08  | Invalid user ID               | Foreign key rejection | Rejected      | PASS   |

## 3. Documents Module

| Test ID | Test Scenario         | Expected Result          | Actual Result | Status |
| ------- | --------------------- | ------------------------ | ------------- | ------ |
| DOC-01  | Retrieve documents    | Records displayed        | Successful    | PASS   |
| DOC-02  | Missing document name | Required field rejection | Rejected      | PASS   |
| DOC-03  | Invalid business ID   | Foreign key rejection    | Rejected      | PASS   |
| DOC-04  | Invalid owner user ID | Foreign key rejection    | Rejected      | PASS   |
| DOC-05  | Negative file size    | Rejection                | Rejected      | PASS   |
| DOC-06  | Insert valid document | Record created           | Successful    | PASS   |
| DOC-07  | Update document       | Record updated           | Successful    | PASS   |
| DOC-08  | Delete test document  | Record deleted           | Successful    | PASS   |

## 4. Reporting Module

| Test ID | Test Scenario                   | Expected Result       | Actual Result              | Status     |
| ------- | ------------------------------- | --------------------- | -------------------------- | ---------- |
| REP-01  | Retrieve user count             | Count displayed       | 3                          | PASS       |
| REP-02  | Retrieve task count             | Count displayed       | 2                          | PASS       |
| REP-03  | Retrieve meeting count          | Count displayed       | 1                          | PASS       |
| REP-04  | Retrieve financial record count | Count displayed       | 2                          | PASS       |
| REP-05  | Retrieve KPI count              | Count displayed       | 2                          | PASS       |
| REP-06  | Retrieve document count         | Count displayed       | 1                          | PASS       |
| REP-07  | Verify task status summary      | Correct status counts | 1 in progress, 1 completed | PASS       |
| REP-08  | Generate/download report        | Report generated      | Not tested                 | NOT TESTED |

## 5. Activity Logs Module

| Test ID | Test Scenario             | Expected Result       | Actual Result      | Status |
| ------- | ------------------------- | --------------------- | ------------------ | ------ |
| LOG-01  | Retrieve activity logs    | Logs displayed        | Successful         | PASS   |
| LOG-02  | Verify action counts      | Correct counts        | 1 CREATE, 1 UPDATE | PASS   |
| LOG-03  | Invalid user ID           | Foreign key rejection | Rejected           | PASS   |
| LOG-04  | Insert valid activity log | Log created           | Successful         | PASS   |
| LOG-05  | Retrieve inserted log     | Log displayed         | Successful         | PASS   |
| LOG-06  | Delete test log           | Log deleted           | Successful         | PASS   |

## 6. API Validation

**Endpoint:** `POST /api/tasks`

| Test ID | Test Scenario        | Expected Result             | Actual Result   | Status   |
| ------- | -------------------- | --------------------------- | --------------- | -------- |
| API-01  | Empty title          | 400 error                   | 400 error       | PASS     |
| API-02  | Missing description  | Task created if optional    | 201 created     | PASS     |
| API-03  | Numeric title        | 400 error                   | 400 error       | PASS     |
| API-04  | Invalid status       | 400 error                   | 400 error       | PASS     |
| API-05  | Invalid due date     | 400 error                   | 400 error       | PASS     |
| API-06  | Duplicate title      | Follow project requirements | 201 created     | ACCEPTED |
| API-07  | Invalid priority     | 400 error                   | 400 error       | PASS     |
| API-08  | Delete task endpoint | Authorized deletion         | Route not found | FAIL     |

## 7. Role-Based Access Testing

| Test ID | Role           | Test Scenario                 | Actual Result       | Status     |
| ------- | -------------- | ----------------------------- | ------------------- | ---------- |
| RBAC-01 | Manager        | Retrieve tasks                | 200 successful      | PASS       |
| RBAC-02 | Manager        | Create task                   | Successful          | PASS       |
| RBAC-03 | Manager        | Update task                   | Successful          | PASS       |
| RBAC-04 | Manager        | Create task with invalid date | 400 rejected        | PASS       |
| RBAC-05 | Manager        | Delete task                   | Route not found     | FAIL       |
| RBAC-06 | Business Owner | Permission testing            | Account unavailable | NOT TESTED |
| RBAC-07 | Investor       | Permission testing            | Account unavailable | NOT TESTED |

## 8. Notes

- PASS means the observed result matched the expected result.
- FAIL means the observed result did not match the expected result.
- NOT TESTED means the test could not be performed.
- API and database test results are recorded separately where applicable.
- Issues identified during testing should be tracked in `Week2_Bug_Report.md`.