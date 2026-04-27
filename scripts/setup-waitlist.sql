-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  user_agent TEXT
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist(email);

-- Enable RLS
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow public insert (for signup)
CREATE POLICY "Allow public to insert" ON waitlist
  FOR INSERT
  WITH CHECK (true);

-- Allow public select (to check duplicates)
CREATE POLICY "Allow public to select own" ON waitlist
  FOR SELECT
  USING (true);
