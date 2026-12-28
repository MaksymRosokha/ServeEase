-- Runs once, when the PostgreSQL container initializes an empty data directory.
-- Keep database names in sync with .env.

CREATE DATABASE serveease_auth_db;
CREATE DATABASE serveease_provider_db;
CREATE DATABASE serveease_booking_db;
CREATE DATABASE serveease_review_db;
CREATE DATABASE serveease_notification_db;
