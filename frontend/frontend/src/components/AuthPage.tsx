import React, { useState } from 'react';
import './AuthPage.css';
import { supabase } from '../lib/supabaseClient';
import { showSuccess, showError, showLoading, dismissToast } from '../utils/toast';

interface AuthPageProps {
  onLogin: (email: string) => void;
}

function AuthPage({ onLogin }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({
    correo: '',
    password: ''
  });
  const [registerData, setRegisterData] = useState({
    nombre: '',
    tipoUsuario: 'interno',
    cargo: '',
    correo: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  const handleTipoUsuario = (tipo: string) => {
    setRegisterData({
      ...registerData,
      tipoUsuario: tipo
    });
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const toastId = showLoading('Iniciando sesión...');

    const { correo, password } = loginData;

    if (!correo || !password) {
      dismissToast(toastId);
      showError('Por favor completa todos los campos.');
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: correo,
        password: password,
      });

      if (error) {
        throw error;
      }

      dismissToast(toastId);
      showSuccess('¡Inicio de sesión exitoso!');
      onLogin(data.user?.email || '');
    } catch (error: any) {
      dismissToast(toastId);
      showError(error.message || 'Error al iniciar sesión.');
      console.error('Error al iniciar sesión:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const toastId = showLoading('Registrando usuario...');

    const { nombre, tipoUsuario, cargo, correo, password, confirmPassword } = registerData;

    if (!nombre || !tipoUsuario || !cargo || !correo || !password || !confirmPassword) {
      dismissToast(toastId);
      showError('Por favor completa todos los campos.');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      dismissToast(toastId);
      showError('Las contraseñas no coinciden.');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      dismissToast(toastId);
      showError('La contraseña debe tener al menos 6 caracteres.');
      setLoading(false);
      return;
    }

    try {
      // 1. Registrar usuario en Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: correo,
        password: password,
      });

      if (authError) {
        throw authError;
      }

      if (authData.user) {
        // 2. Crear perfil en la tabla 'profiles'
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            {
              id: authData.user.id,
              name: nombre,
              user_type: tipoUsuario,
              position: cargo,
              email: correo,
            },
          ]);

        if (profileError) {
          // Si falla la creación del perfil, intentar eliminar el usuario de auth.users
          // Nota: Esto requiere privilegios de administrador para el cliente de Supabase,
          // lo cual no es seguro en el frontend. En un entorno real, esto se manejaría
          // con una función de Edge o un webhook de Supabase.
          // Por ahora, solo lanzamos el error.
          console.warn('Error creating profile, user might need to be manually deleted from auth.users if profile creation failed:', profileError.message);
          throw profileError;
        }
      }

      dismissToast(toastId);
      showSuccess('¡Registro exitoso! Por favor, verifica tu correo electrónico.');
      setIsLogin(true); // Volver a la pestaña de login
    } catch (error: any) {
      dismissToast(toastId);
      showError(error.message || 'Error al registrar usuario.');
      console.error('Error al registrar usuario:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-logo">
          <img src="/logo-fini.png" alt="Logo Universidad" />
        </div>

        <h1 className="auth-title">Sistema de Documentos</h1>
        <p className="auth-subtitle">
          {isLogin
            ? 'Ingresa tus credenciales para continuar'
            : 'Crea tu cuenta para comenzar'}
        </p>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
            disabled={loading}
          >
            Iniciar Sesión
          </button>
          <button
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
            disabled={loading}
          >
            Registrarse
          </button>
        </div>

        {isLogin ? (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label className="auth-label">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              placeholder="tu@email.com"
              value={loginData.correo}
              onChange={handleLoginChange}
              className="auth-input"
              required
              disabled={loading}
            />

            <label className="auth-label">Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={loginData.password}
              onChange={handleLoginChange}
              className="auth-input"
              required
              disabled={loading}
            />

            <button type="submit" className="auth-button" disabled={loading}>
              {loading ? 'Iniciando...' : 'Iniciar Sesión'}
            </button>

            <p className="auth-footer">
              ¿No tienes cuenta?{' '}
              <span
                className="auth-link"
                onClick={() => setIsLogin(false)}
              >
                Regístrate aquí
              </span>
            </p>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <label className="auth-label">Nombre Completo</label>
            <input
              type="text"
              name="nombre"
              placeholder="Juan Pérez"
              value={registerData.nombre}
              onChange={handleRegisterChange}
              className="auth-input"
              required
              disabled={loading}
            />

            <label className="auth-label">Tipo de Usuario</label>
            <div className="tipo-usuario-container">
              <button
                type="button"
                className={`tipo-usuario-btn ${registerData.tipoUsuario === 'interno' ? 'active' : ''}`}
                onClick={() => handleTipoUsuario('interno')}
                disabled={loading}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="9" x2="15" y2="9"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
                Interno
              </button>
              <button
                type="button"
                className={`tipo-usuario-btn ${registerData.tipoUsuario === 'externo' ? 'active' : ''}`}
                onClick={() => handleTipoUsuario('externo')}
                disabled={loading}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                Externo
              </button>
            </div>

            <label className="auth-label">Cargo</label>
            <input
              type="text"
              name="cargo"
              placeholder="Ej: Secretari@, Docente, Estudiante..."
              value={registerData.cargo}
              onChange={handleRegisterChange}
              className="auth-input"
              required
              disabled={loading}
            />

            <label className="auth-label">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              placeholder="tu@email.com"
              value={registerData.correo}
              onChange={handleRegisterChange}
              className="auth-input"
              required
              disabled={loading}
            />

            <label className="auth-label">Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={registerData.password}
              onChange={handleRegisterChange}
              className="auth-input"
              minLength={6}
              required
              disabled={loading}
            />
            <p className="password-hint">Mínimo 6 caracteres</p>

            <label className="auth-label">Confirmar Contraseña</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={registerData.confirmPassword}
              onChange={handleRegisterChange}
              className="auth-input"
              required
              disabled={loading}
            />

            <button type="submit" className="auth-button" disabled={loading}>
              {loading ? 'Creando Cuenta...' : 'Crear Cuenta'}
            </button>

            <p className="auth-footer">
              ¿Ya tienes cuenta?{' '}
              <span
                className="auth-link"
                onClick={() => setIsLogin(true)}
              >
                Inicia sesión aquí
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;