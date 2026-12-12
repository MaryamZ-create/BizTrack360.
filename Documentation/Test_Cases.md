# BizTrack360 — Preliminary Test Cases

**Status note:** These are draft scenarios derived from the stated project scope. They are not evidence that the features exist or have passed. Confirm UI labels, API behavior, fields, permissions, and business rules with the team before execution.

**Status values:** Not Run / Passed / Failed / Blocked

| Test ID | Module      | Scenario                                      | Preconditions                                                   | Steps                                                                              | Test data                             | Expected result                                                                 | Actual result | Status                              |
| ------- | ----------- | --------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------- | ------------- | ----------------------------------- |
| KPI-001 | KPI         | Create a KPI with valid details               | Authorized user; KPI feature available                          | Open KPI area; choose create; enter valid required values; save                    | Approved synthetic KPI details        | KPI is saved and displayed according to the approved workflow                   | Not recorded  | Not Run                             |
| KPI-002 | KPI         | Submit KPI with required field missing        | KPI form available                                              | Leave a required field empty; submit                                               | Missing required value                | Validation message appears and invalid record is not saved                      | Not recorded  | Not Run                             |
| KPI-003 | KPI         | Verify KPI score calculation                  | Formula and source data confirmed                               | Enter/use approved source data; trigger calculation; compare with hand calculation | Team-approved sample dataset          | Stored/displayed score matches the approved formula                             | Not recorded  | Blocked — formula/data pending      |
| KPI-004 | KPI         | Prevent unauthorized KPI modification         | Test accounts for permitted and restricted roles                | Sign in with restricted role; attempt to edit KPI                                  | Approved role accounts                | Restricted action is denied                                                     | Not recorded  | Not Run                             |
| KPI-005 | KPI         | View KPI details                              | KPI record exists                                               | Open KPI list/details                                                              | Existing synthetic KPI                | Correct KPI details are displayed                                               | Not recorded  | Not Run                             |
| RPT-001 | Reporting   | Generate a report with valid criteria         | Reporting feature and test data available                       | Select supported criteria; request report                                          | Approved date range/filter            | Report is generated and reflects matching data                                  | Not recorded  | Not Run                             |
| RPT-002 | Reporting   | Generate report for a range with no records   | Reporting feature available                                     | Select a range with no matching synthetic records                                  | Empty date range                      | Clear empty-state message or empty report is shown; no unrelated records appear | Not recorded  | Not Run                             |
| RPT-003 | Reporting   | Check report values against source records    | Source records and calculation rules confirmed                  | Generate report; compare totals/rows with source data                              | Approved sample records               | Report values and totals match the source and approved rules                    | Not recorded  | Blocked — report rules pending      |
| RPT-004 | Reporting   | Check report access by role                   | Role permissions confirmed                                      | Sign in as each relevant role; open report                                         | Approved role accounts                | Each role sees only permitted reports/data                                      | Not recorded  | Not Run                             |
| FIN-001 | Finance     | Save valid financial record                   | Finance feature available; authorized role                      | Open finance form; enter valid data; save                                          | Synthetic income/expense values       | Record is saved and appears in the relevant view                                | Not recorded  | Not Run                             |
| FIN-002 | Finance     | Reject invalid or missing financial input     | Finance form available                                          | Enter invalid value or omit required field; submit                                 | Text in numeric field / missing value | Validation prevents invalid save and gives a clear message                      | Not recorded  | Not Run                             |
| FIN-003 | Finance     | Verify profit calculation, if implemented     | Approved profit rule and sample data confirmed                  | Enter/use income and expense values; inspect calculated profit                     | Team-approved values                  | Result matches the approved business rule                                       | Not recorded  | Blocked — formula pending           |
| FIN-004 | Finance     | Restrict financial data by role               | Role permissions and test accounts confirmed                    | Sign in with restricted role; attempt prohibited action/view                       | Approved role accounts                | Access is denied or limited according to approved permissions                   | Not recorded  | Not Run                             |
| DOC-001 | Documents   | Upload supported file type                    | Document upload available                                       | Select supported test file; upload                                                 | Harmless synthetic test file          | Upload succeeds and permitted metadata is recorded                              | Not recorded  | Not Run                             |
| DOC-002 | Documents   | Reject unsupported file type                  | Upload validation rules confirmed                               | Select unsupported test file; upload                                               | Unsupported harmless file             | Upload is rejected with a clear message                                         | Not recorded  | Blocked — allowed types pending     |
| DOC-003 | Documents   | Retrieve an uploaded document                 | Test document uploaded                                          | Open document list; retrieve the file                                              | Synthetic test document               | Correct file is retrieved for an authorized user                                | Not recorded  | Not Run                             |
| DOC-004 | Documents   | Restrict document access                      | Document permissions confirmed                                  | Sign in as unauthorized/restricted role; attempt retrieval                         | Restricted test document              | Unauthorized access is denied                                                   | Not recorded  | Not Run                             |
| INT-001 | Integration | Confirm saved KPI data is reflected in report | KPI and reporting features integrated; approved rules confirmed | Create/update KPI data; generate related report                                    | Synthetic KPI data                    | Report reflects the saved data according to approved rules                      | Not recorded  | Blocked — integration/build pending |
| INT-002 | Integration | Confirm finance data consistency              | Finance UI/API/database available                               | Save record; verify in approved UI/API/database view                               | Synthetic finance record              | Same record values are consistently represented across layers                   | Not recorded  | Not Run                             |
| INT-003 | Integration | Confirm document metadata persistence         | Upload service and database available                           | Upload file; inspect document listing/metadata                                     | Synthetic file                        | Metadata persists and corresponds to uploaded file                              | Not recorded  | Not Run                             |

## Execution record
For each executed test, add:
- Date/time
- Tester
- Build/commit ID
- Browser/device
- Actual result
- Status
- Evidence filename/link
- Related bug ID, if failed

Do not change `Not Run` to `Passed` without executing the case and recording evidence.

## Backend API Test Execution Record

**Testing scope:** Authentication, Authorization, Tasks, Meetings and Notifications APIs.

**Test environment:** Local Node.js/Express backend, MySQL database, Thunder Client.

**Execution note:** Results below are based on tests executed during backend testing. Tests marked Passed returned the expected response. The notification error-handling issue was corrected and retested successfully.

### 1. Authentication and Authorization

| Test ID  | Scenario                               | Expected Result  | Actual Result | Status |
| -------- | -------------------------------------- | ---------------- | ------------- | ------ |
| AUTH-001 | Login with empty request body          | 400 Bad Request  | 400 returned  | Passed |
| AUTH-002 | Login with incorrect credentials       | 401 Unauthorized | 401 returned  | Passed |
| AUTH-003 | Login without password                 | 400 Bad Request  | 400 returned  | Passed |
| AUTH-004 | Login with valid admin credentials     | 200 OK           | 200 returned  | Passed |
| AUTH-005 | Login with inactive admin account      | 403 Forbidden    | 403 returned  | Passed |
| AUTH-006 | Login with valid employee credentials  | 200 OK           | 200 returned  | Passed |
| AUTH-007 | Admin accesses protected profile       | 200 OK           | 200 returned  | Passed |
| AUTH-008 | Admin accesses admin-only route        | 200 OK           | 200 returned  | Passed |
| AUTH-009 | Employee accesses admin-only route     | 403 Forbidden    | 403 returned  | Passed |
| AUTH-010 | Employee accesses own profile          | 200 OK           | 200 returned  | Passed |
| AUTH-011 | Access protected profile without token | 401 Unauthorized | 401 returned  | Passed |
| AUTH-012 | Access admin route without token       | 401 Unauthorized | 401 returned  | Passed |

### 2. Task API

| Test ID  | Scenario                               | Expected Result | Actual Result | Status |
| -------- | -------------------------------------- | --------------- | ------------- | ------ |
| TASK-001 | Employee retrieves assigned tasks      | 200 OK          | 200 returned  | Passed |
| TASK-002 | Employee attempts to create a task     | 403 Forbidden   | 403 returned  | Passed |
| TASK-003 | Retrieve a non-existing task           | 404 Not Found   | 404 returned  | Passed |
| TASK-004 | Employee attempts to change task title | 403 Forbidden   | 403 returned  | Passed |

### 3. Meeting API

| Test ID  | Scenario                                                     | Expected Result | Actual Result | Status |
| -------- | ------------------------------------------------------------ | --------------- | ------------- | ------ |
| MEET-001 | Employee retrieves meetings                                  | 200 OK          | 200 returned  | Passed |
| MEET-002 | Employee attempts to create a meeting                        | 403 Forbidden   | 403 returned  | Passed |
| MEET-003 | Retrieve a non-existing meeting                              | 404 Not Found   | 404 returned  | Passed |
| MEET-004 | Employee attempts to update another participant's attendance | 403 Forbidden   | 403 returned  | Passed |
| MEET-005 | Employee attempts to add a participant                       | 403 Forbidden   | 403 returned  | Passed |
| MEET-006 | Employee attempts to remove a participant                    | 403 Forbidden   | 403 returned  | Passed |
| MEET-007 | Employee attempts to update meeting details                  | 403 Forbidden   | 403 returned  | Passed |

### 4. Notification API

| Test ID   | Scenario                                              | Expected Result  | Actual Result                              | Status |
| --------- | ----------------------------------------------------- | ---------------- | ------------------------------------------ | ------ |
| NOTIF-001 | Retrieve all notifications                            | 200 OK           | 200 returned; empty list                   | Passed |
| NOTIF-002 | Retrieve unread notification count                    | 200 OK           | 200 returned                               | Passed |
| NOTIF-003 | Retrieve non-existing notification                    | 404 Not Found    | Initially 500; fixed and retested with 404 | Passed |
| NOTIF-004 | Mark all notifications as read                        | 200 OK           | 200 returned; updated count 0              | Passed |
| NOTIF-005 | Delete non-existing notification                      | 404 Not Found    | 404 returned                               | Passed |
| NOTIF-006 | Delete notification without authentication            | 401 Unauthorized | 401 returned                               | Passed |
| NOTIF-007 | Retrieve unread count without authentication          | 401 Unauthorized | 401 returned                               | Passed |
| NOTIF-008 | Mark all notifications as read without authentication | 401 Unauthorized | 401 returned                               | Passed |

### 5. Database Constraint Tests

| Test ID | Scenario                                         | Expected Result                     | Actual Result                | Status |
| ------- | ------------------------------------------------ | ----------------------------------- | ---------------------------- | ------ |
| DB-001  | Insert task progress above 100                   | Database rejects invalid value      | Check constraint rejected it | Passed |
| DB-002  | Insert negative financial amount                 | Database rejects invalid value      | Check constraint rejected it | Passed |
| DB-003  | Insert financial record with invalid business ID | Foreign key rejects record          | Foreign key rejected it      | Passed |
| DB-004  | Insert duplicate user email                      | Unique constraint rejects duplicate | Duplicate rejected           | Passed |
| DB-005  | Create meeting with end date before start date   | Database rejects invalid dates      | Check constraint rejected it | Passed |

### Execution Summary

- Authentication and Authorization: 12 tests passed.
- Task API: 4 tests passed.
- Meeting API: 7 tests passed.
- Notification API: 8 tests passed.
- Database constraints: 5 tests passed.

**Total: 36 executed tests passed.**

**Known correction:** Notification service initially returned HTTP 500 for a missing notification. The service was updated to assign HTTP status 404 to the error. The endpoint was retested successfully.

**Pending:** KPI, Reporting, Finance API/UI workflows, Document Management and Integration scenarios remain unexecuted and retain their preliminary status until tested.

**Evidence:** Thunder Client responses and database test results should be saved separately in the Testing evidence folder.