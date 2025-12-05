-- Eliminar tablas si ya existen (¡CUIDADO: esto borrará todos los datos existentes en estas tablas!)
DROP TABLE IF EXISTS public.calendar_events CASCADE;
DROP TABLE IF EXISTS public.documents CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Tabla para perfiles de usuario (vinculada a la autenticación de Supabase)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  name TEXT NOT NULL,
  user_type TEXT NOT NULL, -- 'interno' o 'externo'
  position TEXT,
  email TEXT UNIQUE NOT NULL
);

-- Habilitar Row Level Security (RLS) para la tabla profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS para la tabla profiles
CREATE POLICY "Users can view their own profile." ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile." ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile." ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Tabla para documentos
CREATE TABLE public.documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  code TEXT UNIQUE NOT NULL,
  subject TEXT NOT NULL,
  sender TEXT NOT NULL,
  recipient TEXT NOT NULL,
  movement_type TEXT NOT NULL, -- 'entrada' o 'salida'
  classification TEXT NOT NULL, -- 'interno' o 'externo'
  status TEXT NOT NULL, -- 'pendiente', 'proceso' o 'finalizado'
  document_date DATE NOT NULL
);

-- Habilitar Row Level Security (RLS) para la tabla documents
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS para la tabla documents
CREATE POLICY "Users can view their own documents." ON public.documents
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own documents." ON public.documents
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own documents." ON public.documents
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own documents." ON public.documents
  FOR DELETE USING (auth.uid() = user_id);

-- Tabla para eventos del calendario
CREATE TABLE public.calendar_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  status TEXT NOT NULL -- 'pendiente', 'proceso' o 'finalizado'
);

-- Habilitar Row Level Security (RLS) para la tabla calendar_events
ALTER TABLE public.calendar_events ENABLE ROW LEVEL SECURITY;

-- Políticas de RLS para la tabla calendar_events
CREATE POLICY "Users can view their own calendar events." ON public.calendar_events
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own calendar events." ON public.calendar_events
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own calendar events." ON public.calendar_events
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own calendar events." ON public.calendar_events
  FOR DELETE USING (auth.uid() = user_id);