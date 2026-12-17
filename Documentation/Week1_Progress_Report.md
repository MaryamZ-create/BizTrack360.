# BizTrack360 — Week 1 Progress Report

**Prepared by:** Noor Fatima  
**Role:** KPI/Performance and Reporting module contributor; support for Finance and Document modules; Functional/Integration Testing and Documentation  
**Project repository:** https://github.com/MaryamZ-create/BizTrack360  
**Working branch:** `testing-docs`  
**Reporting period:** Week 1  
**Status:** Testing and documentation in progress

## 1. Project overview

BizTrack360 is a web-based business management system intended to centralize business operations. The project uses a three-tier architecture:

- Frontend: React.js
- Backend: Node.js and Express.js
- Database: MySQL

The planned system supports role-based access for Administrator, Business Owner, Manager, Employee, and Investor.

## 2. Week 1 objectives

1. Review the project repository structure and available requirements/design documentation.
2. Establish the testing scope and prepare a software test plan.
3. Prepare test cases and functional test scenarios.
4. Create a requirements traceability matrix.
5. Configure the backend and database testing environment.
6. Execute available backend API and database tests.
7. Record actual results, identify defects, and update testing documentation.

## 3. Assigned responsibilities

- Contribute to KPI/Performance and Reporting modules.
- Support Finance and Document modules.
- Prepare functional and integration testing documentation.
- Execute available backend and database tests.
- Record test results and document identified defects and fixes.

## 4. Work completed in Week 1

The following testing and documentation activities were completed:

- Reviewed the project repository and its backend structure.
- Prepared the Software Test Plan.
- Prepared test cases for the relevant system modules.
- Created the Requirement Traceability Matrix.
- Prepared the Test Environment document.
- Prepared a Bug Report Template.
- Configured and checked the backend testing environment.
- Verified the backend health endpoint.
- Executed authentication and role-based authorization tests.
- Executed Task, Meeting, and Notification API tests.
- Executed database constraint and validation tests.
- Recorded actual test results in the test documentation.
- Identified and corrected a notification not-found error that initially returned HTTP 500 instead of HTTP 404.
- Retested the corrected notification behavior successfully.

## 5. Testing execution summary

A total of **36 tests passed** across the tested backend and database areas.

| Testing area                        | Tests passed | Result   |
| ----------------------------------- | -----------: | -------- |
| Authentication and Authorization    |           12 | PASS     |
| Task API                            |            4 | PASS     |
| Meeting API                         |            7 | PASS     |
| Notification API                    |            8 | PASS     |
| Database validation and constraints |            5 | PASS     |
| **Total**                           |       **36** | **PASS** |

### Key verification results

- Invalid login requests were rejected with appropriate HTTP status codes.
- Valid admin and employee login requests were successful.
- Protected endpoints rejected unauthenticated requests.
- Employee access to restricted administrative and modification operations was denied.
- Task and Meeting APIs returned expected results for the tested scenarios.
- Notification endpoints were checked for retrieval, unread count, read operations, deletion, and authentication.
- Database constraints rejected invalid task progress, negative financial amounts, invalid foreign keys, duplicate email addresses, and invalid meeting dates.
- The notification not-found error was corrected and successfully retested.

## 6. Initial module testing focus

| Module              | Verification focus                                                             | Current status   |
| ------------------- | ------------------------------------------------------------------------------ | ---------------- |
| KPI/Performance     | KPI creation, calculation rules, data source, score storage and access control | Pending          |
| Reporting           | Report generation, data correctness, filters and role-based visibility         | Pending          |
| Finance (support)   | Financial entry validation and database constraints                            | Partially tested |
| Documents (support) | Upload validation, metadata, retrieval and permissions                         | Pending          |
| Tasks               | API access, retrieval and employee permission restrictions                     | Tested           |
| Meetings            | API access, participant permissions and modification restrictions              | Tested           |
| Notifications       | Retrieval, unread count, read operations, deletion and authentication          | Tested           |
| Authentication      | Login validation, protected routes and role-based access                       | Tested           |

## 7. Team coordination required

| Team member / area | Information required                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------ |
| Maryam — Backend   | API endpoints, request/response examples, authentication, validation and error responses   |
| Javeria — Frontend | Relevant pages/forms, navigation flow, field validation and UI states                      |
| Aqdas — Database   | Current ERD/schema, table and column names, keys, constraints, relationships and test data |

Further coordination is required to complete KPI, Reporting, Document, frontend, and end-to-end integration testing.

## 8. Current status and limitations

**Status: Backend and database testing executed; remaining module testing pending.**

- 36 backend and database tests have passed.
- The notification not-found error was fixed and retested.
- KPI calculation and performance results have not yet been verified.
- Reporting and Document module functionality has not yet been executed.
- Frontend UI and complete end-to-end workflows remain untested.
- Performance and response-time benchmarks have not been measured.
- Finance testing is limited to the database validation scenarios listed in the test record.

The completed tests should not be interpreted as verification of every project requirement.

## 9. Risks and dependencies

1. KPI calculations require confirmation of approved formulas and source data.
2. Reporting tests require confirmed report rules, filters, and expected results.
3. Document tests require working upload and retrieval functionality.
4. Frontend testing requires accessible pages and test accounts for relevant roles.
5. Integration testing requires compatible frontend, backend, and database versions.
6. Additional role-based tests may be needed for Business Owner and Investor accounts.

## 10. Planned next steps

- Confirm KPI formulas, source data, and role permissions.
- Obtain reporting requirements and expected report calculations.
- Execute Document module tests when its functionality is available.
- Test frontend forms, validation, and user workflows.
- Perform integration testing across frontend, backend, and database.
- Update test cases and the traceability matrix as additional tests are executed.
- Record any newly identified defects and their retest results.

## 11. Week 1 conclusion

Week 1 established the testing and documentation baseline for BizTrack360 and progressed into actual backend and database verification. A total of 36 tests passed across authentication, authorization, Task API, Meeting API, Notification API, and database validation.

One notification error was identified, corrected, and successfully retested. KPI, Reporting, Document, frontend, and broader integration testing remain pending. The testing documentation has been updated to distinguish completed verification from work that still requires execution.
