import React from 'react';
import './Dashboard.css';

interface DashboardProps {
  userEmail: string;
  userName: string;
  userType: string;
}

function Dashboard({ userEmail, userName, userType }: DashboardProps) {
  const getAvatarInitial = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="dashboard-container">
      {/* Header con info del usuario */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Panel de Control</h1>
        <div className="user-info">
          <div className="user-avatar">
            <span>{getAvatarInitial(userName)}</span>
          </div>
          <div className="user-details">
            <p className="user-email">{userEmail}</p>
            <p className="user-type">{userType}</p>
          </div>
        </div>
      </div>

      {/* Tarjetas de estadísticas superiores */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">HOY</p>
            <h2 className="stat-number">0</h2>
            <p className="stat-description">Documentos Enviados</p>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">HOY</p>
            <h2 className="stat-number">0</h2>
            <p className="stat-description">Documentos Recibidos</p>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">SEMANA</p>
            <h2 className="stat-number">0</h2>
            <p className="stat-description">Enviados esta Semana</p>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
          </div>
          <div className="stat-info">
            <p className="stat-label">SEMANA</p>
            <h2 className="stat-number">0</h2>
            <p className="stat-description">Recibidos esta Semana</p>
          </div>
        </div>
      </div>

      {/* Contenido principal con dos columnas */}
      <div className="dashboard-content">
        {/* Clasificación de Documentos */}
        <div className="dashboard-section">
          <h3 className="section-title">Clasificación de Documentos</h3>
          <div className="classification-list">
            <div className="classification-item">
              <div className="classification-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
              </div>
              <span className="classification-label">Internos</span>
              <span className="classification-count">0</span>
            </div>

            <div className="classification-item">
              <div className="classification-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <span className="classification-label">Externos</span>
              <span className="classification-count">0</span>
            </div>
          </div>
        </div>

        {/* Estado de Documentos */}
        <div className="dashboard-section">
          <h3 className="section-title">Estado de Documentos</h3>
          <div className="status-list">
            <div className="status-item">
              <div className="status-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <span className="status-label">Pendientes</span>
              <span className="status-count">0</span>
            </div>

            <div className="status-item">
              <div className="status-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M12 1v6m0 6v6"></path>
                  <path d="m4.2 4.2 4.2 4.2m5.6 5.6 4.2 4.2M1 12h6m6 0h6M4.2 19.8l4.2-4.2m5.6-5.6 4.2-4.2"></path>
                </svg>
              </div>
              <span className="status-label">En Proceso</span>
              <span className="status-count">0</span>
            </div>

            <div className="status-item">
              <div className="status-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <span className="status-label">Finalizados</span>
              <span className="status-count">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Documentos Recientes */}
      <div className="recent-documents">
        <div className="recent-header">
          <h3 className="section-title">Documentos Recientes</h3>
          <a href="#" className="view-all">Ver todos →</a>
        </div>
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          <p>No hay documentos recientes</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;