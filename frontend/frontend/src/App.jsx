import React, { useState } from 'react';
import AuthPage from './components/AuthPage';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Documentos from './components/Documentos';
import Calendario from './components/Calendario';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [userEmail, setUserEmail] = useState('');

  // Función para manejar el login
  const handleLogin = (email) => {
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