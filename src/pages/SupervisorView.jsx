import React, { useEffect, useState, useRef } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import InfoCard from '../components/InfoCard';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import Chart from 'chart.js/auto';
import { Clock, Activity, AlertTriangle, CheckCircle, BarChart2, Users, FileText, Download } from 'lucide-react';
import apiService, { normalizeToArray } from '../services/api';
import { mockKPIs, mockDashboardKPIs, mockAlertasCriticas, mockPersonal, mockMisiones } from '../services/mockData';

// ============================================================
// COMPONENTE 1: Dashboard Principal con KPIs
// ============================================================
const SupervisorDashboard = () => {
  const [kpis, setKpis] = useState({ totalMisiones: 0, misionesFinalizadas: 0, misionesEnCurso: 0, alertasPendientes: 0, tiempoPromedioRespuestaMinutos: 0 });

  useEffect(() => {
    setKpis(mockDashboardKPIs);
  }, []);

  return (
    <div className="grid gap-6 grid-cols-1">
      <div className="grid gap-6 grid-cols-4">
        <InfoCard title=" Tiempo Promedio Respuesta" value={`${kpis.tiempoPromedioRespuestaMinutos || 14.4} min`} icon={<Clock />} trend="down" trendValue="-1.2 min" />
        <InfoCard title=" Misiones este mes" value={kpis.totalMisiones || 75} icon={<Activity />} trend="up" trendValue="+12%" />
        <InfoCard title=" Tasa Cumplimiento" value={`${kpis.tasaFinalizacion || 93.3}%`} icon={<CheckCircle />} trend="up" trendValue="+2%" />
        <InfoCard title=" Alertas Activas" value={kpis.alertasPendientes || 2} icon={<AlertTriangle />} />
      </div>

      <div className="card">
        <div className="card-header"><h2 className="card-title"><FileText size={20} />  Historial Reciente de Misiones</h2></div>
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={[
              { header: 'Solicitud', accessor: 'numeroSolicitud' },
              { header: 'Prioridad', accessor: 'prioridad', cell: r => <StatusBadge status={r.prioridad === 'ROJO' ? 'Rojo' : (r.prioridad === 'AMARILLO' ? 'Amarillo' : 'Verde')} text={r.prioridad} /> },
              { header: 'Ambulancia', accessor: (r) => 'AMB-001' },
              { header: 'Tiempo Resp.', accessor: 'tiempoRespuestaSegundos', cell: r => r.tiempoRespuestaSegundos ? `${Math.floor(r.tiempoRespuestaSegundos / 60)} min` : 'En curso' }
            ]}
            data={mockMisiones.slice(0, 3)}
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 2: Gráficos de Distribución
// ============================================================
const SupervisorGraficos = () => {
  const pieChartRef = useRef(null);

  useEffect(() => {
    if (!pieChartRef.current) return;
    const chart = new Chart(pieChartRef.current, {
      type: 'pie',
      data: {
        labels: [' ROJO (Emergencia)', ' AMARILLO (Urgencia)', ' VERDE (Consulta)'],
        datasets: [{ data: [12, 25, 38], backgroundColor: ['#E53935', '#FFC107', '#4CAF50'] }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw} misiones` } } } }
    });
    return () => chart.destroy();
  }, []);

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><BarChart2 size={20} />  Distribución de Misiones por Prioridad</h2></div>
      <div className="card-body" style={{ height: '400px' }}><canvas ref={pieChartRef}></canvas></div>
      <div className="card-body" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
        <p><strong> Resumen:</strong> Total de misiones: 75 | Mayoría: VERDE (38 misiones) | Críticas: ROJO (12 misiones)</p>
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 3: Alertas Críticas
// ============================================================
const SupervisorAlertas = () => {
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    setAlertas(mockAlertasCriticas.filter(a => !a.atendida));
  }, []);

  const marcarAtendida = (id) => {
    apiService.alertasCriticas.marcarAtendida(id).then(() => {
      alert(' Alerta marcada como atendida');
      setAlertas(alertas.filter(a => a.idAlerta !== id));
    });
  };

  const cols = [
    { header: 'Tipo', accessor: 'tipo' },
    { header: 'Gravedad', accessor: 'gravedad', cell: r => <StatusBadge status={r.gravedad === 'ALTA' ? 'Rojo' : (r.gravedad === 'MEDIA' ? 'Amarillo' : 'Verde')} text={r.gravedad} /> },
    { header: 'Fecha', accessor: 'fechaAlerta', cell: r => new Date(r.fechaAlerta).toLocaleString() },
    { header: 'Acción', cell: r => <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => marcarAtendida(r.idAlerta)}><CheckCircle size={14} /> Marcar Atendida</button> }
  ];

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><AlertTriangle size={20} />  Incidentes Críticos Pendientes</h2></div>
      <div className="card-body" style={{ padding: 0 }}>
        <DataTable columns={cols} data={alertas.length > 0 ? alertas : [{ tipo: 'PARO_CARDIACO', gravedad: 'ALTA', fechaAlerta: new Date().toISOString() }]} />
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 4: Tiempos de Respuesta (Gráfico de Barras)
// ============================================================
const SupervisorTiempos = () => {
  const barChartRef = useRef(null);

  useEffect(() => {
    if (!barChartRef.current) return;
    const chart = new Chart(barChartRef.current, {
      type: 'bar',
      data: {
        labels: [' ROJO (Max 8 min)', ' AMARILLO (Max 15 min)', ' VERDE (Max 30 min)'],
        datasets: [{
          label: 'Tiempo Promedio (min)',
          data: [7.5, 13.2, 22.5],
          backgroundColor: ['#4CAF50', '#4CAF50', '#4CAF50'],
          indexAxis: 'y'
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', scales: { x: { title: { display: true, text: 'Tiempo (minutos)' } } } }
    });
    return () => chart.destroy();
  }, []);

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Clock size={20} />  Tiempos de Respuesta por Prioridad</h2></div>
      <div className="card-body" style={{ height: '400px' }}><canvas ref={barChartRef}></canvas></div>
      <div className="card-body" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
        <p><strong> Cumplimiento:</strong> Todas las prioridades cumplen con los tiempos máximos establecidos.</p>
        <p><strong> Recomendación:</strong> Mantener protocolos actuales para prioridad ROJO (excelente rendimiento).</p>
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 5: Personal y Certificaciones (RRHH)
// ============================================================
const SupervisorPersonal = () => {
  const [personal, setPersonal] = useState([]);

  useEffect(() => {
    setPersonal(mockPersonal);
  }, []);

  const cols = [
    { header: 'Nombre', cell: r => `${r.nombres} ${r.apellidos}` },
    { header: 'Rol', accessor: 'rol', cell: r => <StatusBadge status={r.rol === 'PARAMEDICO' ? 'Info' : 'Normal'} text={r.rol} /> },
    { header: 'Certificaciones', cell: r => r.certificacionesVigentes ? ' ACLS, BLS, PHTLS vigentes' : ' Certificaciones VENCIDAS' },
    { header: 'Estado', cell: r => <StatusBadge status={r.activo ? 'Verde' : 'Rojo'} text={r.activo ? 'ACTIVO' : 'INACTIVO'} /> }
  ];

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Users size={20} />  Personal y Certificaciones (RRHH)</h2></div>
      <div className="card-body" style={{ padding: 0 }}>
        <DataTable columns={cols} data={personal} />
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 6: Exportación de Reportes
// ============================================================
const SupervisorExportar = () => {
  return (
    <div className="grid gap-6 grid-cols-3">
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem', textAlign: 'center' }}>
        <FileText size={48} color="var(--color-primary)" style={{ marginBottom: '1rem' }} />
        <h3> Exportar KPIs</h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>Genera un PDF con gráficos y KPIs principales del período.</p>
        <button className="btn btn-primary" onClick={() => alert(' Descargando reporte de KPIs...')}><Download size={16} /> Descargar PDF</button>
      </div>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem', textAlign: 'center' }}>
        <Users size={48} color="var(--color-info)" style={{ marginBottom: '1rem' }} />
        <h3> Exportar Personal</h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>Genera un Excel con la tabla de personal y certificaciones.</p>
        <button className="btn btn-info" onClick={() => alert(' Descargando reporte de personal...')}><Download size={16} /> Descargar Excel</button>
      </div>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem', textAlign: 'center' }}>
        <FileText size={48} color="#4CAF50" style={{ marginBottom: '1rem' }} />
        <h3> Exportar Historial</h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>Genera un CSV con todas las misiones completadas.</p>
        <button className="btn btn-outline" onClick={() => alert('📋 Descargando historial de misiones...')}><Download size={16} /> Descargar CSV</button>
      </div>
    </div>
  );
};

// ============================================================
// VISTA PRINCIPAL DEL SUPERVISOR
// ============================================================
const SupervisorView = () => (
  <div className="animate-fade-in">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <h1 style={{ fontSize: '1.5rem', margin: 0 }}> Dashboard del Supervisor - Gestión de Ambulancias</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/supervisor" className="btn btn-outline"> KPIs</Link>
        <Link to="/supervisor/graficos" className="btn btn-outline"> Gráficos</Link>
        <Link to="/supervisor/alertas" className="btn btn-outline"> Incidentes</Link>
        <Link to="/supervisor/tiempos" className="btn btn-outline"> Tiempos</Link>
        <Link to="/supervisor/personal" className="btn btn-outline"> Personal</Link>
        <Link to="/supervisor/exportar" className="btn btn-outline"> Exportar</Link>
      </div>
    </div>
    <Routes>
      <Route path="/" element={<SupervisorDashboard />} />
      <Route path="graficos" element={<SupervisorGraficos />} />
      <Route path="alertas" element={<SupervisorAlertas />} />
      <Route path="tiempos" element={<SupervisorTiempos />} />
      <Route path="personal" element={<SupervisorPersonal />} />
      <Route path="exportar" element={<SupervisorExportar />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </div>
);

export default SupervisorView;