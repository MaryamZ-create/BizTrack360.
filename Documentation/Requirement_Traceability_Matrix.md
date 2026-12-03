# BizTrack360 — Requirement Traceability Matrix (Preliminary)

This matrix maps stated project requirements to draft test cases. Requirement identifiers are assigned for documentation convenience and should be aligned with the team's official SRS identifiers if available.

| Requirement ID | Requirement summary | Related module | Draft test IDs | Verification method | Current status |
|---|---|---|---|---|---|
| REQ-01 | System provides secure authentication and authorization | Authentication / all modules | Add auth cases after login flow confirmed; KPI-004, RPT-004, FIN-004, DOC-004 | Functional and security checks | Pending implementation details |
| REQ-02 | System supports role-based access for defined user roles | All modules | KPI-004, RPT-004, FIN-004, DOC-004 | Role-based functional checks | Pending permission matrix |
| REQ-03 | Users can create, assign, and track tasks | Task Management | To be added after task UI/API is reviewed | Functional and integration checks | Not covered in this module-focused draft |
| REQ-04 | System supports KPI/performance evaluation | KPI/Performance | KPI-001 to KPI-005 | Functional, calculation, authorization | Formula and data source pending |
| REQ-05 | System supports income and expense monitoring | Finance | FIN-001 to FIN-004 | Functional, validation, calculation | Rules/schema pending |
| REQ-06 | System supports document storage, sharing, and retrieval | Documents | DOC-001 to DOC-004 | Functional, integration, access control | File rules/permissions pending |
| REQ-07 | System supports meetings | Meetings | To be added after module review | Functional | Pending |
| REQ-08 | System supports notifications | Notifications | To be added after module review | Functional/integration | Pending |
| REQ-09 | System records user activity | Activity Log | To be added after module review | Functional/integration | Pending |
| REQ-10 | System provides dashboards and reports | Dashboard/Reporting | RPT-001 to RPT-004; INT-001 | Functional, data consistency | Report rules pending |
| NFR-01 | System should be reliable and maintainable | System-wide | Regression and error-handling cases to be added | System/regression | Planned |
| NFR-02 | System should provide appropriate security | System-wide | REQ-01/02 cases; further security cases after design review | Basic security checks | Planned |
| NFR-03 | System should be user-friendly | Frontend | Usability checks after UI is available | User acceptance/usability | Planned |
| NFR-04 | System should support expected scalability | System-wide | Performance/load testing only if requirements and environment are provided | Performance testing | Not scheduled |

## Traceability notes
- This is a preliminary matrix based on the project scope currently available.
- Confirm exact wording and IDs against the approved SRS.
- A requirement is not considered verified merely because a test case has been drafted.
- Update status only after implementation review and test execution.
