import React, { useState } from 'react';
import './Calendario.css';

interface CalendarioProps {
  userEmail: string;
  userName: string;
  userType: string;
}

function Calendario({ userEmail, userName, userType }: CalendarioProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // Diciembre 2025
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // Obtener días del mes
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  // Navegar meses
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Renderizar días
  const renderDays = () => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Días vacíos al inicio
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const isToday = date.getTime() === today.getTime();
      const isSelected = selectedDate && date.getTime() === selectedDate.getTime();

      days.push(
        <div
          key={day}
          className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
          onClick={() => setSelectedDate(date)}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  const getAvatarInitial = (name: string) => {
    return name ? name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="calendario-container">
      {/* Header */}
      <div className="calendario-header">
        <div>
          <h1 className="calendario-title">Calendario</h1>
        </div>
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

      <div className="calendario-content">
        {/* Calendario */}
        <div className="calendar-section">
          <div className="calendar-header">
            <button className="nav-btn" onClick={prevMonth}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <h2 className="calendar-month">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <button className="nav-btn today-btn">Hoy</button>
            <button className="nav-btn" onClick={nextMonth}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          <div className="calendar-grid">
            {daysOfWeek.map(day => (
              <div key={day} className="calendar-weekday">{day}</div>
            ))}
            {renderDays()}
          </div>

          {/* Leyenda */}
          <div className="calendar-legend">
            <h4>Leyenda de Estados</h4>
            <div className="legend-items">
              <div className="legend-item">
                <span className="legend-color pendiente"></span>
                <span>Pendiente</span>
              </div>
              <div className="legend-item">
                <span className="legend-color proceso"></span>
                <span>En Proceso</span>
              </div>
              <div className="legend-item">
                <span className="legend-color finalizado"></span>
                <span>Finalizado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel de información */}
        <div className="info-panel">
          <div className="info-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <h3>Selecciona un día</h3>
          <p>Haz clic en un día del calendario para ver sus documentos</p>
        </div>
      </div>
    </div>
  );
}

export default Calendario;