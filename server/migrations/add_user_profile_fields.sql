-- Add profile fields to users table
-- Run this migration to add phone, country, address, company_name, and professional_title fields

ALTER TABLE users 
ADD COLUMN IF NOT EXISTS phone VARCHAR(20),
ADD COLUMN IF NOT EXISTS country VARCHAR(100),
ADD COLUMN IF NOT EXISTS address TEXT,
ADD COLUMN IF NOT EXISTS company_name VARCHAR(255),
ADD COLUMN IF NOT EXISTS professional_title VARCHAR(255);

-- Add indexes for commonly queried fields
CREATE INDEX IF NOT EXISTS idx_users_name ON users(name);
CREATE INDEX IF NOT EXISTS idx_users_company ON users(company_name);

-- Update existing users to have empty strings instead of NULL for better UI handling
UPDATE users SET phone = '' WHERE phone IS NULL;
UPDATE users SET country = '' WHERE country IS NULL;
UPDATE users SET address = '' WHERE address IS NULL;
UPDATE users SET company_name = '' WHERE company_name IS NULL;
UPDATE users SET professional_title = '' WHERE professional_title IS NULL;

COMMENT ON COLUMN users.phone IS 'User phone number';
COMMENT ON COLUMN users.country IS 'User country';
COMMENT ON COLUMN users.address IS 'User address';
COMMENT ON COLUMN users.company_name IS 'User company or organization name';
COMMENT ON COLUMN users.professional_title IS 'User job title or professional role';
