import React, { useState } from 'react';
import './Documentos.css';

interface DocumentosProps {
  userEmail: string;
  userName: string;
  userType: string;
}

function Documentos({ userEmail, userName, userType }: DocumentosProps) {
  const [filters, setFilters] = useState({
    search: '',
    tipoMovimiento: 'todos',
    clasificacion: 'todos',
    estado: 'todos',
    fechaDesde: '',
    fechaHasta: ''
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const getAvatarInitial = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="documentos-container">
      {/* Header con info del usuario */}
      <div className="documentos-header">
        <div>
          <h1 className="documentos-title">Documentos</h1>
          <p className="documentos-subtitle">Administra todos tus documentos en un solo lugar</p>
        </div>
        <div className="header-actions">
          <button className="btn-registrar">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Registrar Documento
          </button>
          <div className="user-info-small">
            <div className="user-avatar-small">
              <span>{getAvatarInitial(userName)}</span>
            </div>
            <div className="user-details-small">
              <p className="user-email-small">{userEmail}</p>
              <p className="user-type-small">{userType}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de filtros */}
      <div className="filters-section">
        <h3 className="filters-title">Filtros y Búsqueda</h3>

        {/* Barra de búsqueda */}
        <div className="search-bar">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            name="search"
            placeholder="Buscar por código, asunto, remitente o destinatario..."
            value={filters.search}
            onChange={handleFilterChange}
            className="search-input"
          />
        </div>

        {/* Filtros en grid */}
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Tipo de Movimiento</label>
            <select
              name="tipoMovimiento"
              value={filters.tipoMovimiento}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="todos">Todos</option>
              <option value="entrada">Entrada</option>
              <option value="salida">Salida</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Clasificación</label>
            <select
              name="clasificacion"
              value={filters.clasificacion}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="todos">Todos</option>
              <option value="interno">Interno</option>
              <option value="externo">Externo</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Estado</label>
            <select
              name="estado"
              value={filters.estado}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="todos">Todos</option>
              <option value="pendiente">Pendiente</option>
              <option value="proceso">En Proceso</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Fecha Desde</label>
            <input
              type="date"
              name="fechaDesde"
              value={filters.fechaDesde}
              onChange={handleFilterChange}
              className="filter-input"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Fecha Hasta</label>
            <input
              type="date"
              name="fechaHasta"
              value={filters.fechaHasta}
              onChange={handleFilterChange}
              className="filter-input"
            />
          </div>
        </div>
      </div>

      {/* Tabla de documentos */}
      <div className="table-section">
        <div className="table-container">
          <table className="documents-table">
            <thead>
              <tr>
                <th>CÓDIGO</th>
                <th>ASUNTO</th>
                <th>REMITENTE</th>
                <th>DESTINATARIO</th>
                <th>TIPO</th>
                <th>ESTADO</th>
                <th>FECHA</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="8" className="empty-table">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                  </svg>
                  <p>No hay documentos</p>
                  <small>Los documentos que registres aparecerán aquí</small>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Documentos;