USE biztrack360;

-- Sample business
INSERT INTO businesses (
    business_id,
    business_name,
    description
)
VALUES (
    1,
    'BizTrack Demo Business',
    'Sample business for development and testing'
);

-- Sample departments
INSERT INTO departments (
    department_id,
    business_id,
    department_name,
    description
)
VALUES
(
    1,
    1,
    'Development',
    'Software development department'
),
(
    2,
    1,
    'Management',
    'Business management department'
);
-- Sample users for development and testing
INSERT INTO users (
    user_id,
    business_id,
    department_id,
    full_name,
    email,
    password_hash,
    role,
    status
)
VALUES
(
    1,
    1,
    2,
    'Demo Administrator',
    'admin@biztrack.test',
    '$2b$10$.5WBdudb587QiFlfRA5WI.QdeayXmYH.WFbQh4LohyP7CT/PUSjsW',
    'administrator',
    'active'
),
(
    2,
    1,
    1,
    'Demo Employee',
    'employee@biztrack.test',
    '$2b$10$27.T7WD1M6zmfH2z9KKLQOy7J078t7Q1Csro5wpkuCCP7QqhpVZ1K',
    'employee',
    'active'
),
(
    3,
    1,
    2,
    'Demo Manager',
    'manager@biztrack.test',
    '$2b$10$ZA53xW.vfNFxDoG0747LIeBeBhkXztjT/fXlvfbYhsZyqanjE6UPu',
    'manager',
    'active'
);
-- Sample stakeholders
INSERT INTO stakeholders (
    business_id,
    stakeholder_name,
    stakeholder_type,
    email
)
VALUES
(
    1,
    'Demo Client',
    'client',
    'client@example.test'
),
(
    1,
    'Demo Supplier',
    'supplier',
    'supplier@example.test'
);

-- Sample tasks
INSERT INTO tasks (
    business_id,
    title,
    description,
    status,
    priority,
    created_by_user_id,
    assigned_to_user_id,
    progress_percent
)
VALUES
(
    1,
    'Database Setup',
    'Set up the BizTrack360 database',
    'completed',
    'high',
    1,
    2,
    100
),
(
    1,
    'Frontend Integration',
    'Connect frontend with backend APIs',
    'in_progress',
    'medium',
    1,
    2,
    40
);
-- Sample KPI records
INSERT INTO kpis (
    business_id,
    user_id,
    task_id,
    kpi_name,
    description,
    target_value,
    actual_value,
    score,
    evaluation_date
)
VALUES
(
    1,
    2,
    1,
    'Task Completion',
    'Percentage of assigned tasks completed',
    100,
    100,
    100,
    '2026-12-01'
),
(
    1,
    2,
    2,
    'Project Progress',
    'Progress on frontend integration',
    100,
    40,
    40,
    '2026-12-01'
);

-- Sample financial records
INSERT INTO financial_records (
    business_id,
    recorded_by_user_id,
    record_type,
    category,
    amount,
    currency,
    description,
    transaction_date
)
VALUES
(
    1,
    1,
    'income',
    'Services',
    50000.00,
    'PKR',
    'Sample service income',
    '2026-12-01'
),
(
    1,
    1,
    'expense',
    'Software',
    10000.00,
    'PKR',
    'Sample software expense',
    '2026-12-01'
);
-- Sample document
INSERT INTO documents (
    business_id,
    owner_user_id,
    document_name,
    file_name,
    storage_path,
    mime_type,
    file_size_bytes,
    version_number
)
VALUES (
    1,
    1,
    'Project Requirements',
    'requirements.pdf',
    '/uploads/demo/requirements.pdf',
    'application/pdf',
    204800,
    1
);

-- Sample meeting
INSERT INTO meetings (
    business_id,
    organizer_user_id,
    title,
    description,
    location,
    start_at,
    end_at,
    status
)
VALUES (
    1,
    1,
    'Project Review Meeting',
    'Review project development progress',
    'Online',
    '2026-12-10 10:00:00',
    '2026-12-10 11:00:00',
    'scheduled'
);

-- Sample meeting participants
INSERT INTO meeting_participants (
    meeting_id,
    user_id,
    attendance_status
)
VALUES
(1, 1, 'accepted'),
(1, 2, 'invited'),
(1, 3, 'invited');
-- Sample notifications
INSERT INTO notifications (
    user_id,
    task_id,
    meeting_id,
    title,
    message,
    notification_type,
    is_read
)
VALUES
(
    2,
    1,
    NULL,
    'Task Completed',
    'Database Setup task has been completed.',
    'task_update',
    FALSE
),
(
    2,
    NULL,
    1,
    'Meeting Invitation',
    'You have been invited to the Project Review Meeting.',
    'meeting_invitation',
    FALSE
);

-- Sample activity logs
INSERT INTO activity_logs (
    user_id,
    action,
    entity_type,
    entity_id,
    details,
    ip_address
)
VALUES
(
    1,
    'CREATE',
    'task',
    1,
    JSON_OBJECT('title', 'Database Setup'),
    '127.0.0.1'
),
(
    2,
    'UPDATE',
    'task',
    1,
    JSON_OBJECT('status', 'completed'),
    '127.0.0.1'
);