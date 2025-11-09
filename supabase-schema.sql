-- =====================================================
-- SIGBED Website Database Schema
-- Run this in Supabase SQL Editor
-- =====================================================

-- =====================================================
-- 1. EVENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  color TEXT DEFAULT '#8b5cf6',
  instagram_handle TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Policies for events
CREATE POLICY "Events are viewable by everyone" ON events
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert events" ON events
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update events" ON events
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete events" ON events
  FOR DELETE USING (auth.role() = 'authenticated');

-- =====================================================
-- 2. TEAM MEMBERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  domain TEXT NOT NULL, -- marketing, events, creatives, etc.
  role TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Policies for team_members
CREATE POLICY "Team members are viewable by everyone" ON team_members
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert team members" ON team_members
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update team members" ON team_members
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete team members" ON team_members
  FOR DELETE USING (auth.role() = 'authenticated');

-- =====================================================
-- 3. AWARDS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS awards (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT,
  achievement TEXT NOT NULL,
  year INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;

-- Policies for awards
CREATE POLICY "Awards are viewable by everyone" ON awards
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert awards" ON awards
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update awards" ON awards
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete awards" ON awards
  FOR DELETE USING (auth.role() = 'authenticated');

-- =====================================================
-- 4. GALLERY IMAGES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT DEFAULT 'home', -- home, events, team, etc.
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Policies for gallery_images
CREATE POLICY "Gallery images are viewable by everyone" ON gallery_images
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert gallery images" ON gallery_images
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update gallery images" ON gallery_images
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete gallery images" ON gallery_images
  FOR DELETE USING (auth.role() = 'authenticated');

-- =====================================================
-- 5. CREATE STORAGE BUCKET FOR IMAGES
-- =====================================================
-- Run this in Supabase Dashboard > Storage
-- Or use SQL:
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true)
ON CONFLICT DO NOTHING;

-- Storage policies for images bucket
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'images' );

CREATE POLICY "Authenticated users can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Authenticated users can update images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'images' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Authenticated users can delete images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'images' 
  AND auth.role() = 'authenticated'
);

-- =====================================================
-- 6. FUNCTIONS AND TRIGGERS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_team_members_updated_at BEFORE UPDATE ON team_members
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_awards_updated_at BEFORE UPDATE ON awards
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gallery_images_updated_at BEFORE UPDATE ON gallery_images
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 7. INSERT SAMPLE DATA (Optional)
-- =====================================================

-- Sample Events
INSERT INTO events (name, description, color) VALUES
  ('Elicit', 'Annual Tech Symposium', '#8b5cf6'),
  ('Autobots', 'Robotics Competition', '#10B981'),
  ('Throttle', 'Racing Championship', '#F59E0B'),
  ('Evoque', 'Innovation Showcase', '#ff66cc')
ON CONFLICT DO NOTHING;

-- Sample Awards
INSERT INTO awards (title, category, achievement, year) VALUES
  ('WSRO', 'Robotics Competition', 'Winner', 2024),
  ('Navomesh Robo Fest', 'Robotics Championship', '1st Prize', 2024),
  ('WRC', 'World Robotics Championship', 'International Finalist', 2024),
  ('IIT Delhi', 'Robo Soccer & Hover Hurdle', 'National Finalists', 2024),
  ('LNMIIT', 'Robo Race', 'Finalist', 2024),
  ('IIT Kanpur', 'Maneuver', 'National Finalist', 2024),
  ('Skyspark', 'Tech Competition', 'Zonal Finalist', 2024),
  ('NextRack', 'Innovation Challenge', 'First Runner Up', 2024),
  ('DTU', 'Line Following Robot', 'First Prize', 2024),
  ('THAPAR Robothon', 'Robotics Competition', 'First Prize', 2024)
ON CONFLICT DO NOTHING;

-- =====================================================
-- Setup Complete!
-- =====================================================
-- Next steps:
-- 1. Go to Supabase Dashboard > Storage
-- 2. Create a bucket called 'images' (if not created automatically)
-- 3. Make it public
-- 4. Upload your images
-- 5. Use the dashboard to manage content
