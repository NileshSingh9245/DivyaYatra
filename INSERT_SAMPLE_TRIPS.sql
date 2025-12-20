-- RUN THIS IN SUPABASE SQL EDITOR TO ADD TIRUPATI YATRA TRIP

INSERT INTO trips (
  title, 
  holy_place, 
  description, 
  start_date, 
  end_date,
  duration, 
  price, 
  seat_limit, 
  seats_available,
  registration_open,
  status,
  featured,
  thumbnail_url
) VALUES (
  'Tirupati Yatra - Divine Darshan Package',
  'Tirupati, Andhra Pradesh',
  'Embark on a spiritual journey to the abode of Lord Venkateswara. This comprehensive pilgrimage package covers Tirupati Balaji Temple, Simhachalam Temple, and Mallikaarjun Jyotirlinga. Experience divine blessings with VIP darshan arrangements, comfortable accommodations, and guided tours of sacred sites. Perfect for devotees seeking a complete South Indian temple circuit experience.',
  '2026-01-15',
  '2026-01-21',
  7,
  16500.00,
  45,
  45,
  true,
  'upcoming',
  true,
  '/logo_DivyaYatra.png'
);
