# BizTrack360 — Week 2 Bug Report

## Bug 1: Negative KPI Score Accepted

| Field    | Details             |
| -------- | ------------------- |
| Bug ID   | BUG-W2-01           |
| Module   | KPI and Performance |
| Severity | Medium              |
| Priority | Medium              |
| Status   | Open                |
| Type     | Database Validation |

**Description:**

The database accepts negative values in the KPI score field.

**Steps to Reproduce:**

1. Open MySQL Workbench.
2. Select the `biztrack360` database.
3. Insert or update a KPI record with a negative score.
4. Execute the query.

**Expected Result:**

The database should reject negative KPI scores.

**Actual Result:**

The database accepted a negative score.

**Suggested Fix:**

Add a non-negative validation constraint for the KPI score and validate the value in the backend.

**Assigned To:** Backend/Database Developer.

---

## Bug 2: DELETE Task API Route Missing

| Field    | Details         |
| -------- | --------------- |
| Bug ID   | BUG-W2-02       |
| Module   | Task Management |
| Severity | Medium          |
| Priority | Medium          |
| Status   | Open            |
| Type     | API Routing     |

**Endpoint:**

`DELETE /api/tasks/:id`

**Description:**

The DELETE Task API endpoint returns a route-not-found response when a task deletion request is sent.

**Steps to Reproduce:**

1. Start the backend server.
2. Open Thunder Client.
3. Select DELETE method.
4. Enter `http://localhost:5000/api/tasks/5`.
5. Add a valid Manager Bearer Token.
6. Send the request.

**Expected Result:**

The API should delete the task if the user has permission.

**Actual Result:**

The API returned:

`{"success": false, "message": "Route not found: /api/tasks/5"}`

**Suggested Fix:**

Implement or register the DELETE task route in the backend and apply appropriate role-based authorization.

**Assigned To:** Backend Developer (Maryam).

---

## Summary

| Bug ID    | Issue                         | Status |
| --------- | ----------------------------- | ------ |
| BUG-W2-01 | Negative KPI score accepted   | Open   |
| BUG-W2-02 | DELETE Task API route missing | Open   |

**Note:** Both issues were identified during Week 2 testing and require developer review and retesting after fixes.