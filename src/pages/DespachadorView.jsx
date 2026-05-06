import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { AlertTriangle, MapPin, Activity, ClipboardList, Bed, Search, Truck, Users, Send, CheckCircle, Clock } from 'lucide-react';
import apiService, { normalizeToArray } from '../services/api';
import { mockAmbulancias, mockCamasDisponibles, mockAlertasEpidemiologicas, mockMisiones } from '../services/mockData';

// ============================================================
// COMPONENTE 1: Mapa de Ambulancias
// ============================================================
const DespachadorMapa = () => {
  const [ambulancias, setAmbulancias] = useState([]);

  useEffect(() => {
    setAmbulancias(mockAmbulancias);
  }, []);

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><MapPin size={20} /> Mapa de Ambulancias en Tiempo Real</h2></div>
      <div className="card-body" style={{ padding: 0, height: '500px', backgroundColor: '#e5e7eb', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
          <MapPin size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
          <p> Mapa interactivo - Ubicación de ambulancias en tiempo real</p>
          <p style={{ fontSize: '0.875rem' }}> AMB-001: Av. America (En movimiento) |  AMB-002: Zona Central (Detenido) |  AMB-003: Taller (Mantenimiento)</p>
        </div>
        {/* Marcadores simulados */}
        {ambulancias.map((amb, i) => {
          const isRed = amb.estado === 'MANTENIMIENTO';
          const isOrange = amb.estado === 'EN_MISION';
          const color = isRed ? 'var(--color-danger)' : (isOrange ? 'var(--color-warning)' : 'var(--color-primary)');
          return (
            <div key={i} style={{ position: 'absolute', top: `${20 + i * 15}%`, left: `${30 + i * 20}%`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Truck size={24} color={color} fill={color} />
              <span style={{ backgroundColor: 'white', padding: '2px 6px', borderRadius: '12px', fontSize: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', fontWeight: 'bold' }}>
                {amb.codigo}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 2: Órdenes de Misión Activas
// ============================================================
const DespachadorOrdenes = () => {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [ordenSeleccionada, setOrdenSeleccionada] = useState(null);
  const [ambSeleccionada, setAmbSeleccionada] = useState('');
  const [paraSeleccionado, setParaSeleccionado] = useState('');
  const [condSeleccionado, setCondSeleccionado] = useState('');
  const [ambulanciasDisponibles, setAmbulanciasDisponibles] = useState([]);
  const [paramedicos, setParamedicos] = useState([]);
  const [conductores, setConductores] = useState([]);

  // Datos simulados de órdenes de emergencia
  const ordenesEmergencia = [
    { id: 1, codigo: 'EMG-001', prioridad: 'ROJO', ubicacion: 'Av. America #123, Zona Sur', paciente: 'Juan Pérez', eta: '8 min', estado: 'Pendiente' },
    { id: 2, codigo: 'EMG-002', prioridad: 'AMARILLO', ubicacion: 'Calle 16 #456, Zona Centro', paciente: 'María López', eta: '12 min', estado: 'Pendiente' },
    { id: 3, codigo: 'EMG-003', prioridad: 'VERDE', ubicacion: 'Av. Busch #789, Zona Norte', paciente: 'Carlos Mamani', eta: '20 min', estado: 'Pendiente' }
  ];

  useEffect(() => {
    setOrdenes(ordenesEmergencia);
    setAmbulanciasDisponibles(mockAmbulancias.filter(a => a.estado === 'ACTIVO'));
    setParamedicos([
      { documento: '11111111', nombres: 'CARLOS', apellidos: 'RAMIREZ', rol: 'PARAMEDICO', certificacionesVigentes: true },
      { documento: '33333333', nombres: 'LUIS', apellidos: 'MAMANI', rol: 'PARAMEDICO', certificacionesVigentes: false }
    ]);
    setConductores([
      { documento: '22222222', nombres: 'ANA', apellidos: 'GONZALES', rol: 'CONDUCTOR', activo: true },
      { documento: '44444444', nombres: 'MARIA', apellidos: 'FLORES', rol: 'CONDUCTOR', activo: true }
    ]);
    setLoading(false);
  }, []);

  const abrirAsignacion = (orden) => {
    setOrdenSeleccionada(orden);
    setModalOpen(true);
  };

  const enviarMision = async (e) => {
    e.preventDefault();
    try {
      await apiService.mision.validarPreMision({
        codigoAmbulancia: ambSeleccionada,
        codigoParamedico: paraSeleccionado,
        codigoConductor: condSeleccionado
      });
      alert('✅ Validación Exitosa. Misión asignada correctamente.');
      setModalOpen(false);
      setOrdenes(ordenes.filter(o => o.id !== ordenSeleccionada.id));
    } catch (error) {
      alert('❌ Error en validación. Verifica las certificaciones del personal.');
    }
  };

  const cols = [
    { header: 'Código', accessor: 'codigo' },
    { header: 'Prioridad', accessor: 'prioridad', cell: r => <StatusBadge status={r.prioridad === 'ROJO' ? 'Rojo' : (r.prioridad === 'AMARILLO' ? 'Amarillo' : 'Verde')} text={r.prioridad} /> },
    { header: 'Ubicación', accessor: 'ubicacion' },
    { header: 'ETA', accessor: 'eta' },
    { header: 'Paciente', accessor: 'paciente' },
    { header: 'Estado', accessor: 'estado', cell: r => <StatusBadge status="Atención" text={r.estado} /> },
    { header: 'Acción', cell: r => <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => abrirAsignacion(r)}>Asignar </button> }
  ];

  return (
    <>
      <div className="card">
        <div className="card-header"><h2 className="card-title"><ClipboardList size={20} /> Órdenes de Misión Activas</h2></div>
        <div className="card-body" style={{ padding: 0 }}>
          {loading ? <p style={{ padding: '1rem' }}>Cargando...</p> : <DataTable columns={cols} data={ordenes} />}
        </div>
      </div>

      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="card animate-fade-in" style={{ width: '500px', maxWidth: '90%' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h2 className="card-title">Asignar Misión: {ordenSeleccionada?.codigo}</h2>
              <button onClick={() => setModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
            </div>
            <div className="card-body">
              <form onSubmit={enviarMision}>
                <div className="form-group">
                  <label className="form-label"> Seleccionar Ambulancia</label>
                  <select className="form-select" value={ambSeleccionada} onChange={e => setAmbSeleccionada(e.target.value)} required>
                    <option value="">Seleccione...</option>
                    {ambulanciasDisponibles.map((a, i) => <option key={i} value={a.codigo}>{a.codigo} - {a.tipo} ({a.estado})</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label"> Seleccionar Paramédico</label>
                  <select className="form-select" value={paraSeleccionado} onChange={e => setParaSeleccionado(e.target.value)} required>
                    <option value="">Seleccione...</option>
                    {paramedicos.map((p, i) => <option key={i} value={p.documento}>{p.nombres} {p.apellidos} {p.certificacionesVigentes ? '✅ Certificado' : '❌ Certificado VENCIDO'}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label"> Seleccionar Conductor</label>
                  <select className="form-select" value={condSeleccionado} onChange={e => setCondSeleccionado(e.target.value)} required>
                    <option value="">Seleccione...</option>
                    {conductores.map((c, i) => <option key={i} value={c.documento}>{c.nombres} {c.apellidos}</option>)}
                  </select>
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                  <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Cancelar</button>
                  <button type="submit" className="btn btn-primary"><Send size={16} /> Enviar Misión</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ============================================================
// COMPONENTE 3: Panel de Camas Disponibles
// ============================================================
const DespachadorCamas = () => {
  const [camasUCI, setCamasUCI] = useState([]);
  const [camasHosp, setCamasHosp] = useState([]);

  useEffect(() => {
    setCamasUCI(mockCamasDisponibles.UCI || []);
    setCamasHosp(mockCamasDisponibles.HOSPITALIZACION || []);
  }, []);

  const cols = [
    { header: 'Código Cama', accessor: 'codigo' },
    { header: 'Tipo', accessor: 'tipo' },
    { header: 'Ubicación', accessor: 'ubicacion' },
    { header: 'Disponibilidad', accessor: 'disponible', cell: r => <StatusBadge status={r.disponible ? 'Libre' : 'Ocupada'} text={r.disponible ? 'DISPONIBLE' : 'OCUPADA'} /> }
  ];

  return (
    <div className="grid gap-6 grid-cols-1">
      <div className="card">
        <div className="card-header"><h2 className="card-title"><Bed size={20} /> Camas UCI (Unidad de Cuidados Intensivos)</h2></div>
        <div className="card-body" style={{ padding: 0 }}><DataTable columns={cols} data={camasUCI} /></div>
      </div>
      <div className="card">
        <div className="card-header"><h2 className="card-title"><Bed size={20} /> Camas de Hospitalización</h2></div>
        <div className="card-body" style={{ padding: 0 }}><DataTable columns={cols} data={camasHosp} /></div>
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 4: Alertas Epidemiológicas
// ============================================================
const DespachadorAlertas = () => {
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    setAlertas(mockAlertasEpidemiologicas);
  }, []);

  return (
    <div className="grid gap-6 grid-cols-2">
      {alertas.map((alerta, i) => (
        <div key={i} className="card" style={{ borderLeft: `4px solid ${alerta.nivelRiesgo === 'ALTO' ? 'var(--color-danger)' : (alerta.nivelRiesgo === 'MEDIO' ? 'var(--color-warning)' : 'var(--color-info)')}` }}>
          <div className="card-body">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: alerta.nivelRiesgo === 'ALTO' ? 'var(--color-danger)' : (alerta.nivelRiesgo === 'MEDIO' ? 'var(--color-warning)' : 'var(--color-info)') }}>
              <AlertTriangle size={24} /> {alerta.zona}
            </h3>
            <p><strong>Nivel de Riesgo:</strong> <StatusBadge status={alerta.nivelRiesgo === 'ALTO' ? 'Rojo' : (alerta.nivelRiesgo === 'MEDIO' ? 'Amarillo' : 'Verde')} text={alerta.nivelRiesgo} /></p>
            <p><strong>Fecha de Alerta:</strong> {new Date(alerta.fechaAlerta).toLocaleDateString()}</p>
            <p><strong>Estado:</strong> <StatusBadge status={alerta.activa ? 'Activo' : 'Inactivo'} text={alerta.activa ? 'ACTIVA' : 'INACTIVA'} /></p>
            <button className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}> Ordenar protección especial</button>
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================================
// COMPONENTE 5: Historial de Misiones
// ============================================================
const DespachadorHistorial = () => {
  const [misiones, setMisiones] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPrioridad, setFilterPrioridad] = useState('TODAS');

  useEffect(() => {
    setMisiones(mockMisiones);
  }, []);

  const filteredMisiones = misiones.filter(m => {
    const matchesSearch = searchTerm === '' || m.numeroSolicitud.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrioridad = filterPrioridad === 'TODAS' || m.prioridad === filterPrioridad;
    return matchesSearch && matchesPrioridad;
  });

  const cols = [
    { header: 'Solicitud', accessor: 'numeroSolicitud' },
    { header: 'Fecha', accessor: 'fechaHoraLlamada', cell: r => new Date(r.fechaHoraLlamada).toLocaleString() },
    { header: 'Prioridad', accessor: 'prioridad', cell: r => <StatusBadge status={r.prioridad === 'ROJO' ? 'Rojo' : (r.prioridad === 'AMARILLO' ? 'Amarillo' : 'Verde')} text={r.prioridad} /> },
    { header: 'Estado', accessor: 'estado', cell: r => <StatusBadge status={r.estado === 'FINALIZADA' ? 'Verde' : 'Amarillo'} text={r.estado} /> },
    { header: 'Tiempo Respuesta', accessor: 'tiempoRespuestaSegundos', cell: r => r.tiempoRespuestaSegundos ? `${Math.floor(r.tiempoRespuestaSegundos / 60)} min ${r.tiempoRespuestaSegundos % 60} seg` : 'N/A' }
  ];

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Search size={20} /> Historial de Misiones</h2></div>
      <div className="card-body" style={{ padding: 0 }}>
        <div style={{ padding: '1rem', borderBottom: '1px solid var(--color-border)', display: 'flex', gap: '1rem' }}>
          <input type="text" className="form-input" placeholder="Buscar por código..." style={{ maxWidth: '300px' }} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <select className="form-select" style={{ maxWidth: '200px' }} value={filterPrioridad} onChange={e => setFilterPrioridad(e.target.value)}>
            <option value="TODAS">Todas las prioridades</option>
            <option value="ROJO">ROJO</option>
            <option value="AMARILLO">AMARILLO</option>
            <option value="VERDE">VERDE</option>
          </select>
        </div>
        <DataTable columns={cols} data={filteredMisiones} />
      </div>
    </div>
  );
};

// ============================================================
// VISTA PRINCIPAL DEL DESPACHADOR
// ============================================================
const DespachadorView = () => {
  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}> Dashboard de Coordinación Médica</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/despachador" className="btn btn-outline"> Mapa</Link>
          <Link to="/despachador/ordenes" className="btn btn-outline"> Órdenes</Link>
          <Link to="/despachador/camas" className="btn btn-outline"> Camas</Link>
          <Link to="/despachador/alertas" className="btn btn-outline"> Epidemiología</Link>
          <Link to="/despachador/historial" className="btn btn-outline"> Historial</Link>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<DespachadorMapa />} />
        <Route path="ordenes" element={<DespachadorOrdenes />} />
        <Route path="camas" element={<DespachadorCamas />} />
        <Route path="alertas" element={<DespachadorAlertas />} />
        <Route path="historial" element={<DespachadorHistorial />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default DespachadorView;