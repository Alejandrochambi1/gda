import React from 'react';

const StatusBadge = ({ status, text }) => {
  const getStatusColor = () => {
    if (!status) return { bg: 'var(--color-border)', color: 'var(--color-text-muted)' };
    
    switch (String(status).toLowerCase()) {
      case 'activo':
      case 'verde':
      case 'ok':
      case 'libre':
        return { bg: 'var(--color-primary-light)', color: 'var(--color-primary-dark)' };
      case 'inactivo':
      case 'rojo':
      case 'emergencia':
      case 'falla':
      case 'crítico':
        return { bg: 'var(--color-danger-light)', color: 'var(--color-danger)' };
      case 'amarillo':
      case 'atención':
      case 'en misión':
        return { bg: 'var(--color-warning-light)', color: '#F57F17' };
      default:
        return { bg: 'var(--color-border)', color: 'var(--color-text-muted)' };
    }
  };

  const { bg, color } = getStatusColor();

  return (
    <span 
      style={{ 
        backgroundColor: bg, 
        color: color,
        padding: '0.25rem 0.5rem',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.75rem',
        fontWeight: '600',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {text || status}
    </span>
  );
};

export default StatusBadge;
