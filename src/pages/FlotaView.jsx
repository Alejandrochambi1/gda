import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { Package, Truck, AlertCircle, FileText, Wrench, Send, ClipboardList } from 'lucide-react';
import apiService, { normalizeToArray } from '../services/api';
import { mockSituacionActual, mockInsumos, mockAmbulancias } from '../services/mockData';

const FlotaFlota = () => {
  const [situacion, setSituacion] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);

  useEffect(() => {
    // Usar mockData directamente para mostrar inmediatamente
    setSituacion(mockSituacionActual);
    setLoading(false);
  }, []);

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Truck size={20} /> Situación Actual Ambulancias (Principal)</h2></div>
      <div className="card-body">
        {loading ? <p>Cargando stock...</p> : (
          <div className="grid gap-4">
            {situacion.map((amb, i) => (
              <div key={i} style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: expandedRow === i ? 'var(--color-bg)' : 'transparent', cursor: 'pointer' }} onClick={() => setExpandedRow(expandedRow === i ? null : i)}>
                  <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <strong>{amb.codigoAmbulancia || amb.codigo || 'AMB-001'}</strong>
                    <StatusBadge status={amb.resumen?.requiereReposicionUrgente ? 'Crítico' : 'Completo'} text={amb.resumen?.requiereReposicionUrgente ? 'REQUIERE REPOSICIÓN' : 'COMPLETO'} />
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem' }}>Stock: {amb.resumen?.totalInsumosActuales || 0} unidades</span>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Ver Detalle {expandedRow === i ? '▲' : '▼'}</button>
                  </div>
                </div>
                {expandedRow === i && amb.insumos && (
                  <div style={{ padding: '1rem', borderTop: '1px solid var(--color-border)', backgroundColor: '#f9fafb' }}>
                    <table style={{ width: '100%', fontSize: '0.875rem' }}>
                      <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>
                          <th>Insumo</th><th>Requerido</th><th>Actual</th><th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {amb.insumos.map((ins, idx) => (
                          <tr key={idx}>
                            <td>{ins.nombreInsumo}</td>
                            <td>{ins.cantidadRequerida}</td>
                            <td>{ins.cantidadActual}</td>
                            <td><StatusBadge status={ins.esCritico ? 'Crítico' : (ins.diferencia > 0 ? 'Atención' : 'OK')} text={ins.estado} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const FlotaAsignacion = () => {
  const [ambulancias, setAmbulancias] = useState([]);
  const [insumos, setInsumos] = useState([]);
  const [form, setForm] = useState({ ambulancia: '', insumo: '', cantidad: '', lote: '' });

  useEffect(() => {
    setAmbulancias(mockAmbulancias);
    setInsumos(mockInsumos);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    apiService.inventario.asignarInsumo(form.ambulancia, form.insumo, form.cantidad, form.lote).then(() => {
      alert('Asignación exitosa');
      setForm({ ambulancia: '', insumo: '', cantidad: '', lote: '' });
    });
  };

  return (
    <div className="card" style={{ maxWidth: '600px' }}>
      <div className="card-header"><h2 className="card-title"><Package size={20} /> Asignación Directa de Insumos</h2></div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Ambulancia</label>
            <select className="form-select" value={form.ambulancia} onChange={e => setForm({ ...form, ambulancia: e.target.value })} required>
              <option value="">Seleccione...</option>
              {ambulancias.map((a, i) => <option key={i} value={a.codigo}>{a.codigo} - {a.tipo}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Insumo</label>
            <select className="form-select" value={form.insumo} onChange={e => setForm({ ...form, insumo: e.target.value })} required>
              <option value="">Seleccione...</option>
              {insumos.map((ins, i) => <option key={i} value={ins.codigo}>{ins.nombre} ({ins.unidadMedida})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-group"><label className="form-label">Cantidad</label><input type="number" className="form-input" value={form.cantidad} onChange={e => setForm({ ...form, cantidad: e.target.value })} required /></div>
            <div className="form-group"><label className="form-label">Lote</label><input type="text" className="form-input" value={form.lote} onChange={e => setForm({ ...form, lote: e.target.value })} required /></div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}><Send size={16} /> Asignar a Ambulancia</button>
        </form>
      </div>
    </div>
  );
};

const FlotaReposicion = () => {
  const dummyReposiciones = [
    { id: 1, ambulancia: 'AMB-002', insumo: 'OXÍGENO', cantidad: 1550, estado: 'PENDIENTE', fecha: '2025-05-05' },
    { id: 2, ambulancia: 'AMB-002', insumo: 'ADRENALINA', cantidad: 7, estado: 'PENDIENTE', fecha: '2025-05-05' },
    { id: 3, ambulancia: 'AMB-002', insumo: 'SANGRE O+', cantidad: 2, estado: 'URGENTE', fecha: '2025-05-05' }
  ];

  const cols = [
    { header: 'Ambulancia', accessor: 'ambulancia' },
    { header: 'Insumo', accessor: 'insumo' },
    { header: 'Cantidad', accessor: 'cantidad' },
    { header: 'Fecha', accessor: 'fecha' },
    { header: 'Estado', accessor: 'estado', cell: r => <StatusBadge status={r.estado === 'URGENTE' ? 'Crítico' : (r.estado === 'PENDIENTE' ? 'Atención' : 'Normal')} text={r.estado} /> },
    { header: 'Acción', cell: r => <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => alert('Entregado')}>Marcar Entregado</button> }
  ];

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><ClipboardList size={20} /> Solicitudes de Reposición</h2></div>
      <div className="card-body" style={{ padding: 0 }}><DataTable columns={cols} data={dummyReposiciones} /></div>
    </div>
  );
};

const FlotaMantenimiento = () => {
  const [activos, setActivos] = useState([]);

  useEffect(() => {
    setActivos([
      { ambulancia: 'AMB-003', falla: 'Motor - Revisión mayor', fechaIngreso: '2025-05-01', tiempoEstimado: '5 días', estado: 'EN PROCESO' },
      { ambulancia: 'AMB-002', falla: 'Frenos - Pastillas desgastadas', fechaIngreso: '2025-05-04', tiempoEstimado: '2 días', estado: 'PENDIENTE' }
    ]);
  }, []);

  const cols = [
    { header: 'Ambulancia', accessor: 'ambulancia' },
    { header: 'Falla', accessor: 'falla' },
    { header: 'Fecha Ingreso', accessor: 'fechaIngreso' },
    { header: 'Tiempo Estimado', accessor: 'tiempoEstimado' },
    { header: 'Estado', cell: r => <StatusBadge status={r.estado === 'EN PROCESO' ? 'Amarillo' : 'Rojo'} text={r.estado} /> }
  ];

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Wrench size={20} /> Activos en Mantenimiento</h2></div>
      <div className="card-body" style={{ padding: 0 }}><DataTable columns={cols} data={activos} /></div>
    </div>
  );
};

const FlotaAlertas = () => {
  const [sinInsumos, setSinInsumos] = useState([]);

  useEffect(() => {
    const ambulanciasSinStock = mockSituacionActual.filter(s => s.resumen.requiereReposicionUrgente).map(s => ({ codigo: s.codigoAmbulancia }));
    setSinInsumos(ambulanciasSinStock);
  }, []);

  const cols = [
    { header: 'Ambulancia', accessor: 'codigo' },
    { header: 'Alerta', cell: () => <span style={{ color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertCircle size={16} /> Sin insumos asignados o stock crítico</span> },
    { header: 'Acción', cell: () => <Link to="/flota/asignacion" className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Asignar Base</Link> }
  ];

  return (
    <div className="card" style={{ borderTop: '4px solid var(--color-danger)' }}>
      <div className="card-header"><h2 className="card-title" style={{ color: 'var(--color-danger)' }}><AlertCircle size={20} /> Ambulancias Sin Insumos</h2></div>
      <div className="card-body" style={{ padding: 0 }}><DataTable columns={cols} data={sinInsumos} /></div>
    </div>
  );
};

const FlotaView = () => (
  <div className="animate-fade-in">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Gestión de Flota e Inventario</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/flota" className="btn btn-outline">Flota</Link>
        <Link to="/flota/asignacion" className="btn btn-outline">Asignar Insumos</Link>
        <Link to="/flota/reposicion" className="btn btn-outline">Reposiciones</Link>
        <Link to="/flota/mantenimiento" className="btn btn-outline">En Taller</Link>
        <Link to="/flota/alertas" className="btn btn-outline">Alertas Stock</Link>
      </div>
    </div>
    <Routes>
      <Route path="/" element={<FlotaFlota />} />
      <Route path="asignacion" element={<FlotaAsignacion />} />
      <Route path="reposicion" element={<FlotaReposicion />} />
      <Route path="mantenimiento" element={<FlotaMantenimiento />} />
      <Route path="alertas" element={<FlotaAlertas />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </div>
);

export default FlotaView;