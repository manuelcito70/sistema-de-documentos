import React, { useState, useEffect } from 'react';
import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Documentos from './components/Documentos';
import Calendario from './components/Calendario';
import './App.css';
import { supabase } from './lib/supabaseClient';
import { Session } from '@supabase/supabase-js';
import { showSuccess, showError } from './utils/toast';

// Define la interfaz para el perfil del usuario
interface UserProfile {
  name: string;
  user_type: string;
  position: string;
  email: string;
}

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      if (session) {
        await getProfile(session.user.id);
      }
      setLoading(false);
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        if (session) {
          await getProfile(session.user.id);
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const getProfile = async (userId: string) => {
    try {
      const { data, error, status } = await supabase
        .from('profiles')
        .select(`name, user_type, position, email`)
        .eq('id', userId)
        .single();

      if (error && status !== 406) { // 406 means no data, which is fine if profile not created yet
        throw error;
      }

      if (data) {
        setProfile(data);
      } else {
        setProfile(null); // No profile found
      }
    } catch (error: any) {
      console.error('Error fetching profile:', error.message);
      showError('Error al cargar el perfil del usuario.');
      setProfile(null);
    }
  };

  const handleLogin = async (email: string) => {
    // Session state is handled by onAuthStateChange listener
    // We just need to ensure the profile is loaded after login
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await getProfile(user.id);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      showError('Error al cerrar sesión.');
      console.error('Error al cerrar sesión:', error.message);
    } else {
      showSuccess('Sesión cerrada correctamente.');
      setCurrentPage('dashboard');
      setProfile(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-700">Cargando...</p>
      </div>
    );
  }

  if (!session) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // Valores por defecto si el perfil aún no se ha cargado o no existe
  const userEmail = profile?.email || session.user.email || '';
  const userName = profile?.name || 'Usuario';
  const userType = profile?.user_type || 'Interno';

  return (
    <div className="app-container">
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={handleLogout}
      />
      <div className="app-content">
        {currentPage === 'dashboard' && <Dashboard userEmail={userEmail} userName={userName} userType={userType} />}
        {currentPage === 'documentos' && <Documentos userEmail={userEmail} userName={userName} userType={userType} />}
        {currentPage === 'calendario' && <Calendario userEmail={userEmail} userName={userName} userType={userType} />}
      </div>
    </div>
  );
}

export default App;