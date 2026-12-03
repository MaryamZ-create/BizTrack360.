# BizTrack360 — Week 1 Progress Report

**Prepared by:** Noor Fatima  
**Role:** KPI/Performance and Reporting module contributor; support for Finance and Document modules; Functional/Integration Testing and Documentation  
**Project repository:** https://github.com/MaryamZ-create/BizTrack360  
**Working branch:** `testing-docs`  
**Reporting period:** Week 1  
**Status:** Planning and preparation

## 1. Project overview
BizTrack360 is a web-based business management system intended to centralize business operations. The project uses a three-tier architecture:
- Frontend: React.js
- Backend: Node.js and Express.js
- Database: MySQL

The planned system supports role-based access for Administrator, Business Owner, Manager, Employee, and Investor.

## 2. Week 1 objectives
1. Review the project repository structure and the available requirements/design documentation.
2. Establish the testing scope and a preliminary software test plan.
3. Prepare test-case formats and initial functional scenarios.
4. Create a preliminary requirements traceability matrix.
5. Identify testing environment needs, dependencies, and required team coordination.
6. Identify details that must be confirmed before KPI, finance, document, and reporting tests can be executed.

## 3. Assigned responsibilities
- Contribute to KPI/Performance and Reporting modules.
- Support Finance and Document modules.
- Prepare functional and integration test documentation.
- Record actual test results and defects when an executable build and test data are available.

## 4. Work prepared in Week 1
- Defined the preliminary testing scope from the project requirements.
- Prepared a test plan covering functional, integration, system, regression, user-acceptance, and basic security checks.
- Drafted positive and negative test scenarios for the relevant modules.
- Created a preliminary requirements-to-test traceability matrix.
- Listed environment information and dependencies that must be confirmed.
- Prepared a standard bug-report template and evidence-handling guidance.

## 5. Initial module testing focus

| Module | Initial verification focus |
|---|---|
| KPI/Performance | KPI creation/configuration, data source, calculation rules, score storage, display and access control |
| Reporting | Report generation, correctness of displayed data, filters/date ranges, role-based visibility |
| Finance (support) | Income/expense entry, validation, calculated profit if supported, date and access restrictions |
| Documents (support) | Upload validation, metadata, retrieval, permissions, unsupported file handling |

## 6. Team coordination required

| Team member / area | Information required |
|---|---|
| Maryam — Backend | API endpoints, HTTP methods, request/response examples, authentication, validation and error responses |
| Javeria — Frontend | Relevant pages/forms, navigation flow, field validation, loading/error/success states |
| Aqdas — Database | Current ERD/schema, table and column names, keys, constraints, relationships and sample/test data process |

The above information is required to convert preliminary scenarios into executable tests.

## 7. Current status and limitations
**Status: Prepared / Pending team confirmation.**

The application has not been reported as executed or tested in this Week 1 report. Therefore:
- Test cases are drafts and have not been executed.
- Actual results are recorded as `Not Run`.
- Pass/fail counts and defect counts are not available.
- Response-time and performance claims are not measured.
- Database field names, API behavior, KPI formula, and report calculations must be verified against the current implementation.

Any previous report statements claiming completed testing or measured performance should be supported by test evidence before being presented as verified results.

## 8. Risks and dependencies
1. KPI calculations cannot be validated until the approved formula and source data are confirmed.
2. API tests depend on stable backend endpoints and authentication details.
3. Database validation depends on the current schema and constraints.
4. UI functional tests depend on accessible frontend pages and test accounts for relevant roles.
5. Integration testing depends on compatible frontend, backend, and database versions.

## 9. Planned next steps
- Obtain current API documentation/examples from the backend developer.
- Obtain current UI flow and field-validation details from the frontend developer.
- Obtain the latest schema/ERD and approved test data from the database developer.
- Confirm KPI formula, reporting rules, supported filters, and role permissions.
- Execute test cases when a stable build is available and record evidence, actual results, and defects.

## 10. Week 1 conclusion
The Week 1 deliverable establishes a structured testing and documentation baseline for BizTrack360. Execution and verification will follow once the required build, APIs, database schema, and test accounts are available.
