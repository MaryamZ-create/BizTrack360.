# BizTrack360 Database

## Project Information
- Database: biztrack360
- DBMS: MySQL 8+
- Storage Engine: InnoDB
- Character Set: utf8mb4
- Database Developer: Aqdas

## Architecture
BizTrack360 follows a three-tier architecture:
1. Frontend: React.js
2. Backend: Node.js and Express.js
3. Database: MySQL

The Express backend communicates with MySQL through a database access layer.

## Proposed Database Decisions

Status: Initial agreement with Maryam received.
Status of team-wide approval: Pending.

1. Business Owner is proposed as an official system role.
2. Each user initially belongs to one business.
3. Email is globally unique across the database.
4. Stakeholders are separate external contacts, not login users.
5. Proposed roles:
   - administrator
   - business_owner
   - manager
   - employee
   - investor

## Proposed Account Statuses

- active
- inactive
- suspended

These values must be confirmed by the team before schema finalization.

## Database Files

- schema.sql: Table definitions, primary keys, foreign keys and constraints.
- seed.sql: Synthetic sample data for testing.
- README.md: Database documentation and setup instructions.

## Backend Connection Requirements

The backend should use environment variables:

- DB_HOST
- DB_PORT
- DB_USER
- DB_PASSWORD
- DB_NAME

DB_NAME should be biztrack360.

Never commit real database passwords or credentials.

## Integration Rules

1. Backend and database must use exactly the same table names.
2. Backend and database must use exactly the same column names.
3. Role values must match the approved database values.
4. Use parameterized queries.
5. Never return password_hash in API responses.
6. Use foreign keys to maintain referential integrity.

## Pending Work

- Obtain team confirmation of proposed decisions.
- Finalize the database schema.
- Create and verify schema.sql.
- Prepare the ER diagram.
- Prepare synthetic seed data.
- Share the final database contract with the backend developer.
- Test database installation and backend connectivity.
cat >> database/README.md <<'EOF'

## Setup Instructions

1. Create the database using MySQL.
2. Run the schema script: `mysql -u root -p biztrack360 < database/schema.sql`
3. Insert sample data: `mysql -u root -p biztrack360 < database/seed.sql`
4. Configure backend environment variables using `.env.example`.
5. Never commit the actual `.env` file.

## Week 1 Progress

- [x] MySQL database created.
- [x] 12 tables created.
- [x] Primary and foreign key relationships created.
- [x] Synthetic seed data inserted.
- [x] Character set and collation verified.
- [x] Environment example file created.
- [ ] ER diagram and team-wide schema approval pending.
EOF