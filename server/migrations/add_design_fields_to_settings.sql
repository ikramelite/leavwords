-- Add design-related columns to settings table (idempotent-ish)
-- Safe to run multiple times: checks existence before adding

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='primary_color'
  ) THEN
    ALTER TABLE settings ADD COLUMN primary_color TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='background_color'
  ) THEN
    ALTER TABLE settings ADD COLUMN background_color TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='text_color'
  ) THEN
    ALTER TABLE settings ADD COLUMN text_color TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='button_color'
  ) THEN
    ALTER TABLE settings ADD COLUMN button_color TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='font_family'
  ) THEN
    ALTER TABLE settings ADD COLUMN font_family TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='popup_border_radius'
  ) THEN
    ALTER TABLE settings ADD COLUMN popup_border_radius INTEGER;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name='settings' AND column_name='custom_css'
  ) THEN
    ALTER TABLE settings ADD COLUMN custom_css TEXT;
  END IF;
END $$;


