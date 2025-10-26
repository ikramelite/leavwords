-- Migration: Add last_name and rename professional_title to occupation_title
-- Run this migration to update user profile fields

-- Add last_name column
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS last_name VARCHAR(255) DEFAULT '';

-- Rename professional_title to occupation_title
ALTER TABLE users 
RENAME COLUMN professional_title TO occupation_title;

-- Update existing users to have empty strings instead of NULL for last_name
UPDATE users SET last_name = '' WHERE last_name IS NULL;

-- Add index for last_name
CREATE INDEX IF NOT EXISTS idx_users_last_name ON users(last_name);

-- Update comments
COMMENT ON COLUMN users.last_name IS 'User last name';
COMMENT ON COLUMN users.occupation_title IS 'User occupation or job title';

