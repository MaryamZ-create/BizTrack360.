CREATE DATABASE IF NOT EXISTS biztrack360
CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;

USE biztrack360;

CREATE TABLE businesses (
    business_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_name VARCHAR(180) NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE users (
    user_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    department_id BIGINT UNSIGNED NULL,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('administrator','business_owner','manager','employee','investor') NOT NULL,
    status ENUM('active','inactive','suspended') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_users_email (email),
    CONSTRAINT fk_users_business FOREIGN KEY (business_id)
        REFERENCES businesses(business_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;
CREATE TABLE departments (
    department_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    department_name VARCHAR(120) NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_department_business
        UNIQUE (business_id, department_name),

    CONSTRAINT fk_department_business
        FOREIGN KEY (business_id)
        REFERENCES businesses(business_id)
) ENGINE=InnoDB;


CREATE TABLE stakeholders (
    stakeholder_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    stakeholder_name VARCHAR(160) NOT NULL,
    stakeholder_type ENUM(
        'client', 'partner', 'supplier', 'investor', 'other'
    ) DEFAULT 'other',
    email VARCHAR(255) NULL,
    phone VARCHAR(40) NULL,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_stakeholder_business (business_id),

    CONSTRAINT fk_stakeholder_business
        FOREIGN KEY (business_id)
        REFERENCES businesses(business_id)
) ENGINE=InnoDB;
CREATE TABLE tasks (
    task_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(180) NOT NULL,
    description TEXT NULL,
    status ENUM('pending', 'in_progress', 'completed', 'cancelled')
        DEFAULT 'pending',
    priority ENUM('low', 'medium', 'high', 'urgent')
        DEFAULT 'medium',
    created_by_user_id BIGINT UNSIGNED NOT NULL,
    assigned_to_user_id BIGINT UNSIGNED NULL,
    start_date DATE NULL,
    due_date DATE NULL,
    progress_percent TINYINT UNSIGNED DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_task_business_status (business_id, status),
    INDEX idx_task_assignee_status (assigned_to_user_id, status),
    INDEX idx_task_due_date (due_date),

    CONSTRAINT chk_task_progress
        CHECK (progress_percent <= 100),

    CONSTRAINT chk_task_dates
        CHECK (due_date IS NULL OR start_date IS NULL OR due_date >= start_date),

    CONSTRAINT fk_task_business
        FOREIGN KEY (business_id) REFERENCES businesses(business_id),

    CONSTRAINT fk_task_creator
        FOREIGN KEY (created_by_user_id) REFERENCES users(user_id),

    CONSTRAINT fk_task_assignee
        FOREIGN KEY (assigned_to_user_id) REFERENCES users(user_id)
) ENGINE=InnoDB;


CREATE TABLE kpis (
    kpi_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    task_id BIGINT UNSIGNED NULL,
    kpi_name VARCHAR(160) NOT NULL,
    description TEXT NULL,
    target_value DECIMAL(12,2) NULL,
    actual_value DECIMAL(12,2) NULL,
    score DECIMAL(5,2) NULL,
    evaluation_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_kpi_user_date (user_id, evaluation_date),

    CONSTRAINT fk_kpi_business
        FOREIGN KEY (business_id) REFERENCES businesses(business_id),

    CONSTRAINT fk_kpi_user
        FOREIGN KEY (user_id) REFERENCES users(user_id),

    CONSTRAINT fk_kpi_task
        FOREIGN KEY (task_id) REFERENCES tasks(task_id)
) ENGINE=InnoDB;
CREATE TABLE financial_records (
    financial_record_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    recorded_by_user_id BIGINT UNSIGNED NOT NULL,
    record_type ENUM('income', 'expense') NOT NULL,
    category VARCHAR(100) NOT NULL,
    amount DECIMAL(14,2) NOT NULL,
    currency CHAR(3) DEFAULT 'PKR',
    description TEXT NULL,
    transaction_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_financial_business_date (business_id, transaction_date),

    CONSTRAINT chk_financial_amount CHECK (amount >= 0),

    CONSTRAINT fk_financial_business
        FOREIGN KEY (business_id) REFERENCES businesses(business_id),

    CONSTRAINT fk_financial_user
        FOREIGN KEY (recorded_by_user_id) REFERENCES users(user_id)
) ENGINE=InnoDB;


CREATE TABLE documents (
    document_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    owner_user_id BIGINT UNSIGNED NOT NULL,
    document_name VARCHAR(255) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    storage_path VARCHAR(500) NOT NULL,
    mime_type VARCHAR(120) NULL,
    file_size_bytes BIGINT UNSIGNED NULL,
    version_number INT UNSIGNED DEFAULT 1,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_document_business_owner (business_id, owner_user_id),

    CONSTRAINT fk_document_business
        FOREIGN KEY (business_id) REFERENCES businesses(business_id),

    CONSTRAINT fk_document_owner
        FOREIGN KEY (owner_user_id) REFERENCES users(user_id)
) ENGINE=InnoDB;
CREATE TABLE meetings (
    meeting_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    business_id BIGINT UNSIGNED NOT NULL,
    organizer_user_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(180) NOT NULL,
    description TEXT NULL,
    location VARCHAR(255) NULL,
    start_at DATETIME NOT NULL,
    end_at DATETIME NOT NULL,
    status ENUM('scheduled', 'completed', 'cancelled')
        DEFAULT 'scheduled',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_meeting_business_start (business_id, start_at),

    CONSTRAINT chk_meeting_dates CHECK (end_at > start_at),

    CONSTRAINT fk_meeting_business
        FOREIGN KEY (business_id) REFERENCES businesses(business_id),

    CONSTRAINT fk_meeting_organizer
        FOREIGN KEY (organizer_user_id) REFERENCES users(user_id)
) ENGINE=InnoDB;


CREATE TABLE meeting_participants (
    meeting_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    attendance_status ENUM(
        'invited', 'accepted', 'declined', 'attended', 'absent'
    ) DEFAULT 'invited',

    PRIMARY KEY (meeting_id, user_id),

    CONSTRAINT fk_participant_meeting
        FOREIGN KEY (meeting_id)
        REFERENCES meetings(meeting_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_participant_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE notifications (
    notification_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    task_id BIGINT UNSIGNED NULL,
    meeting_id BIGINT UNSIGNED NULL,
    title VARCHAR(180) NOT NULL,
    message TEXT NOT NULL,
    notification_type VARCHAR(60) NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_notification_user_read (user_id, is_read, created_at),

    CONSTRAINT fk_notification_user
        FOREIGN KEY (user_id) REFERENCES users(user_id),

    CONSTRAINT fk_notification_task
        FOREIGN KEY (task_id) REFERENCES tasks(task_id),

    CONSTRAINT fk_notification_meeting
        FOREIGN KEY (meeting_id) REFERENCES meetings(meeting_id)
) ENGINE=InnoDB;


CREATE TABLE activity_logs (
    activity_log_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NULL,
    action VARCHAR(120) NOT NULL,
    entity_type VARCHAR(80) NULL,
    entity_id BIGINT UNSIGNED NULL,
    details JSON NULL,
    ip_address VARCHAR(45) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_activity_user_time (user_id, created_at),
    INDEX idx_activity_entity (entity_type, entity_id),

    CONSTRAINT fk_activity_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
) ENGINE=InnoDB;
-- Add department relationship to users
ALTER TABLE users
ADD CONSTRAINT fk_user_department
FOREIGN KEY (department_id)
REFERENCES departments(department_id);

-- Add business owner relationship to businesses
ALTER TABLE businesses
ADD COLUMN owner_user_id BIGINT UNSIGNED NULL;

ALTER TABLE businesses
ADD CONSTRAINT fk_business_owner
FOREIGN KEY (owner_user_id)
REFERENCES users(user_id);