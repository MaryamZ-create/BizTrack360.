# BizTrack360 - Proposed Entity Relationship Diagram

> Status: Draft. Pending final team approval.

```mermaid
erDiagram
    BUSINESSES ||--o{ USERS : has
    BUSINESSES ||--o{ DEPARTMENTS : contains
    BUSINESSES ||--o{ STAKEHOLDERS : has
    BUSINESSES ||--o{ TASKS : manages
    BUSINESSES ||--o{ KPIS : tracks
    BUSINESSES ||--o{ FINANCIAL_RECORDS : records
    BUSINESSES ||--o{ DOCUMENTS : stores
    BUSINESSES ||--o{ MEETINGS : schedules

    DEPARTMENTS ||--o{ USERS : includes
    USERS ||--o{ TASKS : assigned
    USERS ||--o{ MEETINGS : organizes
    MEETINGS ||--o{ MEETING_PARTICIPANTS : has
    USERS ||--o{ MEETING_PARTICIPANTS : participates
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ ACTIVITY_LOGS : performs
    TASKS ||--o{ KPIS : evaluated_by
    USERS ||--o{ DOCUMENTS : uploads
    USERS ||--o{ FINANCIAL_RECORDS : records

    BUSINESSES {
        int business_id PK
        varchar business_name
    }

    USERS {
        int user_id PK
        int business_id FK
        int department_id FK
        varchar full_name
        varchar email UK
        varchar password_hash
        varchar role
        varchar status
    }

    DEPARTMENTS {
        int department_id PK
        int business_id FK
        varchar department_name
    }

    STAKEHOLDERS {
        int stakeholder_id PK
        int business_id FK
        varchar name
        varchar email
    }

    TASKS {
        int task_id PK
        int business_id FK
        int assigned_to_user_id FK
        varchar title
        varchar status
    }

    KPIS {
        int kpi_id PK
        int business_id FK
        int task_id FK
        varchar kpi_name
    }

    FINANCIAL_RECORDS {
        int financial
_record_id PK
        int business_id FK
        int recorded_by_user_id FK
    }

    DOCUMENTS {
        int document_id PK
        int business_id FK
        int owner_user_id FK
    }

    MEETINGS {
        int meeting_id PK
        int business_id FK
        int organizer_user_id FK
    }

    MEETING_PARTICIPANTS {
        int participant_id PK
        int meeting_id FK
        int user_id FK
    }

    NOTIFICATIONS {
        int notification_id PK
        int user_id FK
    }

    ACTIVITY_LOGS {
        int activity_log_id PK
        int user_id FK
    }

```
