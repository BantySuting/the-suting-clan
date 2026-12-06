
-- ==========================================
-- Project: The Suting Clan
-- Migration: Create profiles table
-- Purpose: Store website user profiles
-- ==========================================

BEGIN;

-- Create profiles table
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    full_name TEXT NOT NULL
        CHECK (char_length(trim(full_name)) BETWEEN 1 AND 150),

    avatar_path TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles
ENABLE ROW LEVEL SECURITY;

-- Restrict API access
REVOKE ALL ON TABLE public.profiles
FROM PUBLIC, anon, authenticated;

-- Allow authenticated users to read profiles
GRANT SELECT ON TABLE public.profiles
TO authenticated;

-- Allow users to read only their own profile
CREATE POLICY "profiles_select_own"
ON public.profiles
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = id);

COMMIT;
