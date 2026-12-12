# BizTrack360 — Bug Report Template

Copy this template for each identified defect.

## Bug ID
BUG-XXX

## Title
[Short, specific description]

## Module
[KPI / Reporting / Finance / Documents / Authentication / Tasks / Meetings / Notifications / Other]

## Environment
- Build / commit:
- Operating system:
- Browser and version:
- API base URL:
- Test account role:

## Preconditions
[Required setup or existing data]

## Steps to reproduce
1. 
2. 
3. 

## Test data
[Use synthetic or approved data only. Never include passwords, tokens, or secrets.]

## Expected result
[What should happen according to the approved requirement]

## Actual result
[What actually happened]

## Severity
[Critical / High / Medium / Low]

## Priority
[High / Medium / Low]

## Status
[New / Assigned / In Progress / Fixed / Retest / Closed / Reopened]

## Evidence
[Filename or repository-relative path; remove confidential information]

## Related requirement / test case
[Requirement ID and Test ID]

---

## Example: Defect identified and fixed during Week 1

**Bug ID:** BUG-001

**Title:** Notification not-found request returned HTTP 500 instead of HTTP 404.

**Module:** Notifications

**Environment:**
- Operating system: Windows
- Backend: Node.js / Express.js
- API base URL: `http://localhost:5000`
- API testing tool: Thunder Client

**Preconditions:**
- Backend server running.
- Employee test account authenticated.

**Steps to reproduce:**
1. Send a GET request to `/api/notifications/99999`.
2. Use an authenticated employee account.
3. Check the HTTP response status.

**Test data:**
- Notification ID: 99999 (non-existing record).

**Expected result:**
HTTP 404 Not Found.

**Actual result:**
Initially returned HTTP 500 Internal Server Error.

**Severity:** Medium

**Priority:** Medium

**Status:** Fixed and Retested

**Fix:**
Updated notification service error handling to return status code 404 when a notification does not exist.

**Retest result:**
The same request returned HTTP 404 successfully after the fix.

**Evidence:**
Recorded in the Notification API test execution results.

**Related test case:**
Notification API — Not-found notification retrieval test.

