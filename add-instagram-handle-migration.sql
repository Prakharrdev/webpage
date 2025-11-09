-- Add instagram_handle column to events table
-- Run this in Supabase SQL Editor

ALTER TABLE events 
ADD COLUMN IF NOT EXISTS instagram_handle TEXT;

-- Optional: Add a comment to the column
COMMENT ON COLUMN events.instagram_handle IS 'Instagram handle without @ symbol';
