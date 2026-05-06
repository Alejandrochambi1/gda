import React from 'react';

const InfoCard = ({ title, value, icon, trend, trendValue }) => {
  return (
    <div className="card">
      <div className="card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem', fontWeight: '500' }}>{title}</h3>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-text-main)' }}>{value}</div>
          </div>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: 'var(--radius-md)', 
            backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {icon}
          </div>
        </div>
        {trend && (
          <div style={{ marginTop: '1rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <span style={{ 
              color: trend === 'up' ? 'var(--color-primary)' : 'var(--color-danger)',
              fontWeight: '600'
            }}>
              {trendValue}
            </span>
            <span style={{ color: 'var(--color-text-muted)' }}>vs mes anterior</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default InfoCard;
