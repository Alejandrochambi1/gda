import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { Wrench, CheckCircle, AlertTriangle, XCircle, Droplet, Fuel, Send, MessageSquare } from 'lucide-react';
import apiService, { normalizeToArray, safeRequest } from '../services/api';
import { mockDesinfeccion, mockSituacionActual } from '../services/mockData';

const ConductorChecklist = () => {
  const [checklist, setChecklist] = useState({ luces: 'ok', frenos: 'ok', neumaticos: 'ok', sirenas: 'ok', aceite: 'ok', combustibleLitros: 0 });

  const renderBtn = (item, status, icon, color) => {
    const isSelected = checklist[item] === status;
    return (
      <button type="button" onClick={() => setChecklist({ ...checklist, [item]: status })}
        style={{
          display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem', borderRadius: 'var(--radius-md)',
          border: `1px solid ${isSelected ? color : 'var(--color-border)'}`,
          backgroundColor: isSelected ? `${color}20` : 'transparent',
          color: isSelected ? color : 'var(--color-text-muted)',
          flex: 1, justifyContent: 'center', transition: 'all 0.2s'
        }}>
        {icon} {status.toUpperCase()}
      </button>
    );
  };

  const enviarNovedad = () => {
    apiService.notificaciones.enviarNotificacion({ destinatario: 'MANTENIMIENTO', mensaje: 'Falla detectada en revisión', canal: 'SISTEMA' })
      .then(() => alert('Notificación a Mantenimiento enviada'));
  };

  return (
    <div className="card" style={{ maxWidth: '800px' }}>
      <div className="card-header"><h2 className="card-title"><CheckCircle size={20} /> Checklist Diario de Pre-uso</h2></div>
      <div className="card-body">
        <div className="grid gap-4">
          {['luces', 'frenos', 'neumaticos', 'sirenas', 'aceite'].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ textTransform: 'capitalize', fontWeight: '500' }}>{item}</span>
              <div style={{ display: 'flex', gap: '0.5rem', width: '300px' }}>
                {renderBtn(item, 'ok', <CheckCircle size={14} />, 'var(--color-primary)')}
                {renderBtn(item, 'atencion', <AlertTriangle size={14} />, 'var(--color-warning)')}
                {renderBtn(item, 'falla', <XCircle size={14} />, 'var(--color-danger)')}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--color-border)' }}>
            <span style={{ fontWeight: '500' }}>Combustible (Litros actuales)</span>
            <input type="number" className="form-input" style={{ width: '300px' }} value={checklist.combustibleLitros} onChange={e => setChecklist({ ...checklist, combustibleLitros: e.target.value })} />
          </div>
        </div>
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button className="btn btn-danger" onClick={enviarNovedad}><Wrench size={16} /> Reportar Fallas</button>
          <button className="btn btn-primary"><CheckCircle size={16} /> Guardar Checklist</button>
        </div>
      </div>
    </div>
  );
};

const ConductorDesinfeccion = () => {
  const [estado, setEstado] = useState(null);

  useEffect(() => {
    // Usar mockData directamente
    setEstado(mockDesinfeccion);
  }, []);

  return (
    <div className="card" style={{ borderLeft: '4px solid var(--color-info)', maxWidth: '600px' }}>
      <div className="card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Droplet size={24} color="var(--color-info)" /> Desinfección Terminal</h3>
            <p style={{ margin: 0 }}><strong>Certificado:</strong> {estado?.certificado || 'N/A'}</p>
            <p style={{ margin: 0 }}><strong>Última:</strong> {estado?.fechaRealizada ? new Date(estado.fechaRealizada).toLocaleDateString() : 'N/A'}</p>
            <p style={{ margin: 0 }}><strong>Estado:</strong> <StatusBadge status={estado?.estado || 'Certificada'} /></p>
          </div>
          <button className="btn btn-info" style={{ backgroundColor: 'var(--color-info-light)', color: 'var(--color-info)' }} onClick={() => alert('Solicitud de limpieza enviada a Bioseguridad')}>
            Solicitar Limpieza
          </button>
        </div>
      </div>
    </div>
  );
};

const ConductorMantenimiento = () => {
  const [mantenimientos, setMantenimientos] = useState([]);

  useEffect(() => {
    // Datos simulados para mantenimiento
    setMantenimientos([
      { fechaIngreso: '2025-04-15', tipo: 'PREVENTIVO', descripcion: 'Cambio de aceite y filtros', estado: 'COMPLETADO' },
      { fechaIngreso: '2025-04-28', tipo: 'CORRECTIVO', descripcion: 'Reparación de frenos', estado: 'EN PROCESO' },
      { fechaIngreso: '2025-05-01', tipo: 'PREVENTIVO', descripcion: 'Revisión de luces y sirenas', estado: 'PENDIENTE' }
    ]);
  }, []);

  const cols = [
    { header: 'Fecha', accessor: 'fechaIngreso' },
    { header: 'Tipo', accessor: 'tipo', cell: r => <StatusBadge status={r.tipo === 'PREVENTIVO' ? 'Verde' : 'Amarillo'} text={r.tipo} /> },
    { header: 'Descripción', accessor: 'descripcion' },
    { header: 'Estado', cell: r => <StatusBadge status={r.estado === 'COMPLETADO' ? 'Verde' : r.estado === 'EN PROCESO' ? 'Amarillo' : 'Rojo'} text={r.estado} /> }
  ];

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Wrench size={20} /> Historial de Mantenimientos (Taller)</h2></div>
      <div className="card-body" style={{ padding: 0 }}>
        <DataTable columns={cols} data={mantenimientos} />
      </div>
    </div>
  );
};

const ConductorCombustible = () => {
  const [registro, setRegistro] = useState({ km: '', litros: '', costo: '', fecha: '' });

  const enviarRegistro = (e) => {
    e.preventDefault();
    alert('Registro de carga enviado a Logística');
  };

  return (
    <div className="card" style={{ maxWidth: '600px' }}>
      <div className="card-header"><h2 className="card-title"><Fuel size={20} /> Registro de Carga de Combustible</h2></div>
      <div className="card-body">
        <form onSubmit={enviarRegistro}>
          <div className="grid gap-4 grid-cols-2">
            <div className="form-group"><label className="form-label">Kilometraje Actual</label><input type="number" className="form-input" required /></div>
            <div className="form-group"><label className="form-label">Litros Cargados</label><input type="number" className="form-input" required /></div>
            <div className="form-group"><label className="form-label">Costo Total ($)</label><input type="number" className="form-input" required /></div>
            <div className="form-group"><label className="form-label">Fecha de Carga</label><input type="date" className="form-input" required /></div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>Registrar Carga</button>
        </form>
      </div>
    </div>
  );
};

const ConductorNotificaciones = () => {
  const notificar = (msg) => {
    apiService.notificaciones.enviarNotificacion({ destinatario: 'CENTRAL', mensaje: msg, canal: 'SISTEMA' }).then(() => alert(`Enviado: ${msg}`));
  };

  return (
    <div className="card" style={{ maxWidth: '600px' }}>
      <div className="card-header"><h2 className="card-title"><MessageSquare size={20} /> Notificaciones Rápidas</h2></div>
      <div className="card-body">
        <div className="grid gap-4">
          <button className="btn btn-outline" onClick={() => notificar('Obstáculo en ruta, cambiando trayectoria')}><AlertTriangle size={16} /> Reportar obstáculo en ruta</button>
          <button className="btn btn-danger" onClick={() => notificar('Solicito asistencia inmediata')}><AlertTriangle size={16} /> Solicitar asistencia (Central)</button>
          <button className="btn btn-primary" onClick={() => notificar('Aproximando al hospital con paciente')}><CheckCircle size={16} /> Avisar llegada a Hospital</button>
        </div>
      </div>
    </div>
  );
};

const ConductorView = () => (
  <div className="animate-fade-in">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Operación de Vehículo (Conductor)</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/conductor" className="btn btn-outline">Checklist Diario</Link>
        <Link to="/conductor/mantenimiento" className="btn btn-outline">Mantenimiento</Link>
        <Link to="/conductor/combustible" className="btn btn-outline">Combustible</Link>
        <Link to="/conductor/desinfeccion" className="btn btn-outline">Desinfección</Link>
        <Link to="/conductor/notificaciones" className="btn btn-outline">Notificaciones</Link>
      </div>
    </div>
    <Routes>
      <Route path="/" element={<ConductorChecklist />} />
      <Route path="mantenimiento" element={<ConductorMantenimiento />} />
      <Route path="combustible" element={<ConductorCombustible />} />
      <Route path="desinfeccion" element={<ConductorDesinfeccion />} />
      <Route path="notificaciones" element={<ConductorNotificaciones />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </div>
);

export default ConductorView;