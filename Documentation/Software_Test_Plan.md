# BizTrack360 — Software Test Plan

## 1. Purpose
This plan defines the testing scope, objectives, approach, environment, responsibilities, and reporting process for BizTrack360. It also records the testing activities performed during Week 1.

## 2. Project under test
BizTrack360 is a web-based business management system using React.js, Node.js/Express.js, and MySQL in a three-tier architecture.

## 3. Test objectives
- Verify that implemented features meet the available project requirements.
- Verify authentication and role-based access restrictions.
- Verify API behavior and database validation.
- Check input validation, error handling, and data consistency.
- Identify, record, and communicate defects.
- Retest fixes and perform regression checks when changes are made.
- Maintain traceability between requirements and test cases.

## 4. Scope

### In scope
- Authentication and role-based authorization.
- Task API.
- Meeting API.
- Notification API.
- Database constraints and validation.
- KPI/Performance module.
- Reporting module.
- Finance module support.
- Document module support.
- Relevant integration points between UI, API, and database.
- Basic security checks, including unauthorized access and input validation.

### Out of scope for the current execution
- Production penetration testing.
- Formal load/stress testing.
- Features not available in the current test environment.
- Calculation or workflow rules not yet approved by the project team.

## 5. Test levels and types

| Type             | Purpose                                                     | Current status              |
| ---------------- | ----------------------------------------------------------- | --------------------------- |
| Functional       | Check individual feature behavior against requirements      | Partially executed          |
| API Testing      | Verify endpoints, responses, validation and permissions     | Executed for selected APIs  |
| Database Testing | Verify constraints, relationships and invalid data handling | Executed for selected cases |
| Integration      | Check communication between frontend, backend and database  | Pending                     |
| System           | Check complete application workflows                        | Pending                     |
| Regression       | Check that changes do not break existing functionality      | Limited retesting performed |
| User Acceptance  | Check workflows against stakeholder expectations            | Pending                     |
| Basic Security   | Check role restrictions and unauthorized access             | Partially executed          |

Unit testing may be performed by module developers; test ownership and framework should be agreed by the team.

## 6. Test approach
1. Review the requirement and identify its expected behavior.
2. Confirm the related UI, API, and database implementation.
3. Prepare synthetic test data.
4. Execute positive and negative scenarios.
5. Record expected and actual results.
6. Mark each case `Passed`, `Failed`, `Blocked`, or `Not Run`.
7. Record defects with reproducible steps and evidence.
8. Retest fixes and run relevant regression cases.
9. Update the Requirement Traceability Matrix based on actual results.

## 7. Entry criteria
- A testable build or feature branch is available.
- Required endpoints and access details are available.
- Database schema and test data are available.
- Test accounts for relevant roles are available through an approved process.
- Expected business rules, including KPI formulas, are confirmed before related testing.

## 8. Exit criteria
- Planned test cases have been executed or their blocked/not-run status explained.
- Failures have corresponding defect records.
- Critical defects are communicated to the team.
- Retest and regression results are recorded.
- A test summary is prepared from actual execution evidence.
- Remaining untested requirements are clearly identified.

## 9. Environment and tools
- GitHub repository: `MaryamZ-create/BizTrack360`
- Working documentation branch: `testing-docs`
- Operating environment: Windows
- Backend: Node.js and Express.js
- Frontend: React.js
- Database: MySQL
- Database client: MySQL Workbench
- API testing client: Thunder Client
- Code editor: Visual Studio Code
- Backend server: Local development environment, port 5000
- Health endpoint: `GET /health` — successfully verified.

Credentials, access tokens, and secrets must not be stored in this repository.

## 10. Test data
Synthetic test data was used for the executed scenarios. Testing included valid values, invalid values, missing fields, boundary values, and role-specific accounts.

Test accounts included Administrator, Employee, and Manager roles. Passwords and authentication tokens are excluded from documentation.

## 11. Defect management
Each defect should include an ID, title, module, environment/build, preconditions, steps, expected result, actual result, severity, priority, status, and evidence reference.

Suggested severity:
- Critical: system unusable, data loss, or serious security/access issue.
- High: major required function unavailable or incorrect.
- Medium: feature works incorrectly with a workaround.
- Low: minor UI/content issue.

Suggested status: New, Assigned, In Progress, Fixed, Retest, Closed, Reopened.

### Defect identified during Week 1
The Notification API initially returned HTTP 500 for a notification that did not exist. The service error handling was updated to return HTTP 404. The affected behavior was retested successfully.

## 12. Risks and assumptions
- Current implementation may differ from preliminary requirements.
- KPI formula and report rules still require confirmation.
- Endpoint names, payloads, database columns, and validation rules must be checked against the implementation.
- Frontend and integration testing depend on an accessible and stable build.
- Testing results apply only to the scenarios actually executed.

## 13. Deliverables
- Software Test Plan
- Test Cases and execution records
- Requirement Traceability Matrix
- Test Environment record
- Bug Report Template
- Week 1 Progress Report
- Test execution summary

## 14. Week 1 execution summary

A total of **36 tests passed** across the following areas:

| Testing area                        | Passed |
| ----------------------------------- | -----: |
| Authentication and Authorization    |     12 |
| Task API                            |      4 |
| Meeting API                         |      7 |
| Notification API                    |      8 |
| Database validation and constraints |      5 |
| **Total**                           | **36** |

The above results cover selected backend API and database scenarios. KPI, Reporting, Document, frontend UI, and complete integration testing remain pending.
