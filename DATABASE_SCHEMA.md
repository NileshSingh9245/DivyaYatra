# Divya Yatra - Supabase Database Schema

Execute these SQL commands in your Supabase SQL Editor (in order):

## 1. Enable UUID Extension

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

## 2. Create Profiles Table

```sql
-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, role)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'name', 'user');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

## 3. Create Site Settings Table

```sql
-- Site settings for admin-controlled content
CREATE TABLE site_settings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'general',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Site settings viewable by everyone"
  ON site_settings FOR SELECT
  USING (true);

CREATE POLICY "Only admins can modify site settings"
  ON site_settings FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Insert default settings
INSERT INTO site_settings (key, value, description, category) VALUES
('hero_title', '"Divya Yatra - Sacred Pilgrimages"', 'Main hero section title', 'homepage'),
('hero_subtitle', '"Experience divine journeys to holy places across India"', 'Hero section subtitle', 'homepage'),
('hero_image', '"/images/hero-default.jpg"', 'Hero section background image', 'homepage'),
('about_title', '"About Our Sacred Journeys"', 'About section title', 'homepage'),
('about_content', '"We organize spiritually enriching pilgrimages to the most sacred places in India. With over 10 years of experience, we ensure comfort, safety, and devotion in every journey."', 'About section content', 'homepage'),
('contact_email', '"info@divyayatra.com"', 'Contact email', 'contact'),
('contact_phone', '"+91 98765 43210"', 'Contact phone', 'contact'),
('contact_address', '"Mumbai, Maharashtra, India"', 'Contact address', 'contact'),
('payment_qr_image', '"/images/payment-qr.jpg"', 'Payment QR code image', 'payment'),
('payment_instructions', '"Scan QR code and upload screenshot"', 'Payment instructions', 'payment'),
('footer_text', '"© 2024 Divya Yatra. All rights reserved."', 'Footer copyright text', 'footer'),
('site_logo', '"/images/logo.png"', 'Site logo image', 'branding'),
('seo_title', '"Divya Yatra - Holy Pilgrimages & Tours"', 'SEO title', 'seo'),
('seo_description', '"Join us for sacred pilgrimages to holy places across India. Safe, comfortable, and spiritually enriching tours."', 'SEO description', 'seo');
```

## 4. Create Trips Table

```sql
-- Trips table
CREATE TABLE trips (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  holy_place TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  duration INTEGER NOT NULL, -- in days
  price DECIMAL(10, 2) NOT NULL,
  seat_limit INTEGER NOT NULL,
  seats_available INTEGER NOT NULL,
  thumbnail_url TEXT,
  registration_open BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'ongoing', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Trips viewable by everyone"
  ON trips FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage trips"
  ON trips FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
```

## 5. Create Itinerary Table

```sql
-- Itinerary (day-wise schedule for trips)
CREATE TABLE itinerary (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  day_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  activities JSONB, -- Array of activities
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE itinerary ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Itinerary viewable by everyone"
  ON itinerary FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage itinerary"
  ON itinerary FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
```

## 6. Create Pickup Points Table

```sql
-- Pickup points for trips
CREATE TABLE pickup_points (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  location TEXT NOT NULL,
  time TIME NOT NULL,
  address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE pickup_points ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Pickup points viewable by everyone"
  ON pickup_points FOR SELECT
  USING (true);

CREATE POLICY "Only admins can manage pickup points"
  ON pickup_points FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
```

## 7. Create Bookings Table

```sql
-- Bookings table
CREATE TABLE bookings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  pickup_point_id UUID REFERENCES pickup_points(id) ON DELETE SET NULL,
  number_of_seats INTEGER NOT NULL DEFAULT 1,
  total_amount DECIMAL(10, 2) NOT NULL,
  payment_proof_url TEXT,
  transaction_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pending bookings"
  ON bookings FOR UPDATE
  USING (auth.uid() = user_id AND status = 'pending');

CREATE POLICY "Admins can view all bookings"
  ON bookings FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update bookings"
  ON bookings FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Function to update seats when booking is approved
CREATE OR REPLACE FUNCTION update_trip_seats()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'approved' AND OLD.status != 'approved' THEN
    UPDATE trips
    SET seats_available = seats_available - NEW.number_of_seats
    WHERE id = NEW.trip_id;
  ELSIF NEW.status != 'approved' AND OLD.status = 'approved' THEN
    UPDATE trips
    SET seats_available = seats_available + NEW.number_of_seats
    WHERE id = NEW.trip_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for seat updates
CREATE TRIGGER on_booking_status_change
  AFTER UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_trip_seats();
```

## 8. Create Messages Table (Group Chat)

```sql
-- Messages table for trip group chat
CREATE TABLE messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  message TEXT NOT NULL,
  is_announcement BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view messages for trips they booked"
  ON messages FOR SELECT
  USING (
    trip_id IN (
      SELECT trip_id FROM bookings
      WHERE user_id = auth.uid()
      AND status = 'approved'
    )
    OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Approved users can send messages"
  ON messages FOR INSERT
  WITH CHECK (
    auth.uid() = user_id
    AND (
      trip_id IN (
        SELECT trip_id FROM bookings
        WHERE user_id = auth.uid()
        AND status = 'approved'
      )
      OR
      EXISTS (
        SELECT 1 FROM profiles
        WHERE profiles.id = auth.uid()
        AND profiles.role = 'admin'
      )
    )
  );

CREATE POLICY "Only admins can delete messages"
  ON messages FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
```

## 9. Create Storage Buckets

```sql
-- Create storage buckets (run in SQL editor)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('payment-proofs', 'payment-proofs', false),
  ('trip-images', 'trip-images', true),
  ('site-assets', 'site-assets', true),
  ('avatars', 'avatars', true);

-- Storage policies for payment proofs
CREATE POLICY "Users can upload own payment proofs"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'payment-proofs'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can view own payment proofs"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'payment-proofs'
    AND (
      auth.uid()::text = (storage.foldername(name))[1]
      OR
      EXISTS (
        SELECT 1 FROM profiles
        WHERE profiles.id = auth.uid()
        AND profiles.role = 'admin'
      )
    )
  );

-- Storage policies for trip images (admin only upload)
CREATE POLICY "Anyone can view trip images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'trip-images');

CREATE POLICY "Only admins can upload trip images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'trip-images'
    AND EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Storage policies for site assets (admin only)
CREATE POLICY "Anyone can view site assets"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'site-assets');

CREATE POLICY "Only admins can manage site assets"
  ON storage.objects FOR ALL
  USING (
    bucket_id = 'site-assets'
    AND EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Storage policies for avatars
CREATE POLICY "Anyone can view avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'avatars'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update own avatar"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'avatars'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
```

## 10. Create Realtime Publication

```sql
-- Enable realtime for messages table
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
```

## 11. Create Indexes for Performance

```sql
-- Indexes for better query performance
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_trip_id ON bookings(trip_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_messages_trip_id ON messages(trip_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);
CREATE INDEX idx_trips_status ON trips(status);
CREATE INDEX idx_trips_start_date ON trips(start_date);
CREATE INDEX idx_itinerary_trip_id ON itinerary(trip_id);
CREATE INDEX idx_pickup_points_trip_id ON pickup_points(trip_id);
```

## 12. Create Admin User (After first user signup)

```sql
-- After signing up with your email, run this to make yourself admin
UPDATE profiles
SET role = 'admin'
WHERE id = (SELECT id FROM auth.users WHERE email = 'your-admin-email@example.com');
```

---

## Setup Instructions

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Create a new query
4. Copy and paste each section above in order
5. Execute each section one by one
6. Verify tables are created in Table Editor
7. Check Storage > Buckets to ensure buckets are created
8. Sign up with your first user
9. Run the admin user SQL to promote yourself to admin

## Environment Variables

After setup, add these to your `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Testing the Setup

You can test with sample data:

```sql
-- Insert a sample trip
INSERT INTO trips (
  title, holy_place, description, start_date, end_date,
  duration, price, seat_limit, seats_available, registration_open
) VALUES (
  'Char Dham Yatra 2024',
  'Uttarakhand (Yamunotri, Gangotri, Kedarnath, Badrinath)',
  'Experience the divine journey to all four Char Dhams in the Himalayas',
  '2024-05-15',
  '2024-05-27',
  13,
  35000.00,
  40,
  40,
  true
);
```
