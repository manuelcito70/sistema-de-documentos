import React, { useState } from 'react';
import AuthPage from './components/AuthPage'; // Mantener como .jsx por ahora, se convertirá después
import Sidebar from './components/Sidebar'; // Mantener como .jsx por ahora
import Dashboard from './components/Dashboard'; // Mantener como .jsx por ahora
import Documentos from './components/Documentos'; // Mantener como .jsx por ahora
import Calendario from './components/Calendario'; // Mantener como .jsx por ahora
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [userEmail, setUserEmail] = useState<string>('');

  // Función para manejar el login
  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
  };

  // Función para cerrar sesión
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setCurrentPage('dashboard');
  };

  // Si no está autenticado, mostrar página de login
  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // Si está autenticado, mostrar el dashboard con sidebar
  return (
    <div className="app-container">
      <Sidebar 
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={handleLogout}
      />
      <div className="app-content">
        {currentPage === 'dashboard' && <Dashboard userEmail={userEmail} />}
        {currentPage === 'documentos' && <Documentos userEmail={userEmail} />}
        {currentPage === 'calendario' && <Calendario userEmail={userEmail} />}
      </div>
    </div>
  );
}

export default App;