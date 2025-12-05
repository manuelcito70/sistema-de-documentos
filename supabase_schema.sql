-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  name text,
  user_type text,
  position text,
  email text
);

-- Set up Row Level Security (RLS)
-- Enable RLS on the profiles table
alter table profiles enable row level security;

-- Allow authenticated users to read their own profile
create policy "Public profiles are viewable by the user who created them."
  on profiles for select using (auth.uid() = id);

-- Allow authenticated users to insert their own profile
create policy "Users can insert their own profile."
  on profiles for insert with check (auth.uid() = id);

-- Allow authenticated users to update their own profile
create policy "Users can update own profile."
  on profiles for update using (auth.uid() = id);

-- This trigger automatically creates a profile entry when a new user signs up via Supabase Auth.
-- See https://supabase.com/docs/guides/auth/managing-user-data#create-profile-on-new-user
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();