-- Drop tables if they exist to start from a clean slate
DROP TABLE IF EXISTS public.cases;
DROP TABLE IF EXISTS public.profiles;

-- Create the 'profiles' table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name TEXT,
  username TEXT UNIQUE,
  contact TEXT,
  avatar_url TEXT
);

-- Create the 'cases' table
CREATE TABLE public.cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  name TEXT,
  age INTEGER,
  gender TEXT,
  photo_url TEXT,
  last_seen_location TEXT,
  last_seen_date DATE,
  description TEXT,
  guardian_contact TEXT,
  status TEXT,
  priority TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS) for both tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cases ENABLE ROW LEVEL SECURITY;

-- Create Security Policies for 'profiles' table

-- Policy to allow users to view their own profile
CREATE POLICY "Users can select their own profile."
ON public.profiles FOR SELECT
USING (auth.uid() = id);

-- Policy to allow users to insert their own profile
CREATE POLICY "Users can insert their own profile."
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- Policy to allow users to update their own profile
CREATE POLICY "Users can update their own profile."
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

-- Create Security Policies for 'cases' table

-- Policy for SELECT
CREATE POLICY "Allow all users to select all cases"
ON public.cases FOR SELECT
USING (true);

-- Policy for INSERT
CREATE POLICY "Allow authenticated users to insert new cases"
ON public.cases FOR INSERT
TO authenticated
WITH CHECK (true);

-- Policy for UPDATE
CREATE POLICY "Allow authenticated users to update any case"
ON public.cases FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Policy for DELETE
CREATE POLICY "Allow users to delete their own cases"
ON public.cases FOR DELETE
USING (auth.uid() = user_id);