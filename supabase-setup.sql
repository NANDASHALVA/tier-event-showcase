-- Create the events table
CREATE TABLE IF NOT EXISTS events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  image_url TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('free', 'silver', 'gold', 'platinum')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on tier for better query performance
CREATE INDEX IF NOT EXISTS idx_events_tier ON events(tier);

-- Create an index on event_date for sorting
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);

-- Enable Row Level Security (RLS)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Create RLS policy (optional - for additional security)
-- This policy allows all authenticated users to read events
-- In a real app, you might want more sophisticated policies
CREATE POLICY "Allow authenticated users to read events" ON events
  FOR SELECT USING (auth.role() = 'authenticated');

-- Seed the table with sample events
INSERT INTO events (title, description, event_date, image_url, tier) VALUES
-- Free Tier Events
(
  'Community Meetup',
  'Join our monthly community meetup where developers share their latest projects and insights. Network with fellow developers and learn from each other.',
  '2024-02-15 18:00:00+00',
  'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop',
  'free'
),
(
  'Open Source Workshop',
  'Learn the basics of contributing to open source projects. We\'ll cover Git workflows, finding issues to work on, and best practices for collaboration.',
  '2024-02-20 14:00:00+00',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
  'free'
),

-- Silver Tier Events
(
  'Advanced React Patterns',
  'Deep dive into advanced React patterns including compound components, render props, and custom hooks. Perfect for developers looking to level up their React skills.',
  '2024-02-25 19:00:00+00',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop',
  'silver'
),
(
  'Database Design Workshop',
  'Learn database design principles, normalization, and optimization techniques. Hands-on workshop with real-world examples.',
  '2024-03-01 16:00:00+00',
  'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=300&fit=crop',
  'silver'
),

-- Gold Tier Events
(
  'System Architecture Summit',
  'Exclusive event for senior developers. Discuss microservices, distributed systems, and architectural patterns with industry experts.',
  '2024-03-05 09:00:00+00',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
  'gold'
),
(
  'AI/ML Integration Workshop',
  'Learn how to integrate AI and machine learning into your applications. Hands-on workshop with TensorFlow and real-world use cases.',
  '2024-03-10 13:00:00+00',
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
  'gold'
),

-- Platinum Tier Events
(
  'Executive Tech Leadership Forum',
  'Exclusive forum for CTOs and tech leaders. Discuss technology strategy, team building, and industry trends with other executives.',
  '2024-03-15 08:00:00+00',
  'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
  'platinum'
),
(
  'Innovation Lab Experience',
  'Access to our state-of-the-art innovation lab. Work with cutting-edge technology including AR/VR, IoT devices, and experimental frameworks.',
  '2024-03-20 10:00:00+00',
  'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
  'platinum'
);

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update the updated_at column
CREATE TRIGGER update_events_updated_at 
    BEFORE UPDATE ON events 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column(); 