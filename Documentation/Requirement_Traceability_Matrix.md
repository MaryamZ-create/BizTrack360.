# BizTrack360 — Requirement Traceability Matrix

This matrix maps BizTrack360 project requirements to the test cases executed during backend and database testing.

**Status values:** Verified (Tested) / Partially Verified / Pending

| Requirement ID | Requirement Summary                                      | Related Module                  | Related Test IDs                                                             | Verification Method                                      | Current Status     |
| -------------- | -------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------ |
| REQ-01         | System provides secure authentication and authorization  | Authentication                  | AUTH-001 to AUTH-012                                                         | Login and authentication checks                          | Verified (Tested)  |
| REQ-02         | System supports role-based access for defined user roles | Authentication, Tasks, Meetings | AUTH-007 to AUTH-012, TASK-002, TASK-004, MEET-002, MEET-004 to MEET-007     | Role-based access checks                                 | Partially Verified |
| REQ-03         | Users can create, assign, and track tasks                | Task Management                 | TASK-001 to TASK-004                                                         | API functional and permission checks                     | Partially Verified |
| REQ-04         | System supports KPI and performance evaluation           | KPI/Performance                 | KPI-001 to KPI-005                                                           | Functional and calculation testing                       | Pending            |
| REQ-05         | System supports income and expense monitoring            | Finance                         | DB-002, DB-003                                                               | Database validation and constraint testing               | Partially Verified |
| REQ-06         | System supports document storage, sharing, and retrieval | Documents                       | DOC-001 to DOC-004                                                           | Functional and access-control testing                    | Pending            |
| REQ-07         | System supports meetings                                 | Meetings                        | MEET-001 to MEET-007, DB-005                                                 | API functional, permission and database validation       | Partially Verified |
| REQ-08         | System supports notifications                            | Notifications                   | NOTIF-001 to NOTIF-008                                                       | API functional, error-handling and authentication checks | Partially Verified |
| REQ-09         | System records user activity                             | Activity Log                    | Pending                                                                      | Functional and integration testing                       | Pending            |
| REQ-10         | System provides dashboards and reports                   | Dashboard/Reporting             | RPT-001 to RPT-004, INT-001                                                  | Functional and data consistency testing                  | Pending            |
| NFR-01         | System should be reliable and maintainable               | System-wide                     | NOTIF-003, NOTIF-005                                                         | Error-handling and response validation                   | Partially Verified |
| NFR-02         | System should provide appropriate security               | System-wide                     | AUTH-001 to AUTH-012, TASK-002, MEET-004 to MEET-007, NOTIF-006 to NOTIF-008 | Authentication and authorization checks                  | Partially Verified |
| NFR-03         | System should be user-friendly                           | Frontend                        | Pending                                                                      | Usability and user acceptance testing                    | Pending            |
| NFR-04         | System should support expected scalability               | System-wide                     | Pending                                                                      | Performance and load testing                             | Pending            |

## Database Constraint Traceability

| Database Test ID | Requirement Area | Verification                                       |
| ---------------- | ---------------- | -------------------------------------------------- |
| DB-001           | Task Management  | Task progress cannot exceed 100                    |
| DB-002           | Finance          | Negative financial amounts are rejected            |
| DB-003           | Finance/Business | Invalid business references are rejected           |
| DB-004           | User Management  | Duplicate user emails are rejected                 |
| DB-005           | Meetings         | Meeting end date cannot be earlier than start date |

## Traceability Notes

- This matrix is based on the currently available project requirements and executed tests.
- Requirement IDs are documentation identifiers and should be aligned with the approved SRS.
- Partially Verified means only selected functionality has been tested, not the entire requirement.
- Pending requirements have not yet been verified through execution.
- Database constraint tests verify database-level rules, not complete frontend or business workflows.
- Further testing is required for KPI, Reporting, Finance workflows, Document Management, Activity Logs and Integration.

## Execution Summary

- Authentication and Authorization: 12 tests passed.
- Task API: 4 tests passed.
- Meeting API: 7 tests passed.
- Notification API: 8 tests passed.
- Database Constraints: 5 tests passed.

**Total: 36 executed tests passed.**