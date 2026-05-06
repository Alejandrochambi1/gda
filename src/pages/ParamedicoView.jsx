import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';
import { Activity, AlertCircle, Send, BarChart2, Package, Shield, CheckCircle, User, Play, LogIn } from 'lucide-react';
import apiService from '../services/api';
import { mockPaciente, mockConstantesVitales, mockProtocoloBioseguridad, mockSituacionActual } from '../services/mockData';

// ============================================================
// COMPONENTE 1: Misión Actual (Principal)
// ============================================================
const ParamedicoMision = () => {
  const [paciente, setPaciente] = useState(null);
  const [constantes, setConstantes] = useState({
    frecuenciaCardiaca: '', presionSistolica: '', presionDiastolica: '',
    saturacionOxigeno: '', frecuenciaRespiratoria: '', temperatura: '', glasgow: ''
  });
  const [estadoMision, setEstadoMision] = useState(1); // 1: Asignada, 2: En ruta, 3: Llegada, 4: En hospital
  const [constantesRegistradas, setConstantesRegistradas] = useState([]);

  useEffect(() => {
    setPaciente(mockPaciente);
    setConstantesRegistradas(mockConstantesVitales);
  }, []);

  const handleRegistrar = async (e) => {
    e.preventDefault();
    const nuevaConstante = {
      fechaRegistro: new Date().toISOString(),
      frecuenciaCardiaca: parseInt(constantes.frecuenciaCardiaca),
      presionSistolica: parseInt(constantes.presionSistolica),
      presionDiastolica: parseInt(constantes.presionDiastolica),
      saturacionOxigeno: parseInt(constantes.saturacionOxigeno),
      temperatura: parseFloat(constantes.temperatura),
      glasgow: parseInt(constantes.glasgow)
    };

    setConstantesRegistradas([nuevaConstante, ...constantesRegistradas]);
    alert(' Constantes vitales registradas correctamente');
    setConstantes({ frecuenciaCardiaca: '', presionSistolica: '', presionDiastolica: '', saturacionOxigeno: '', frecuenciaRespiratoria: '', temperatura: '', glasgow: '' });
  };

  const esCritico = () => {
    const fc = parseInt(constantes.frecuenciaCardiaca);
    const paS = parseInt(constantes.presionSistolica);
    const sat = parseInt(constantes.saturacionOxigeno);
    const temp = parseFloat(constantes.temperatura);
    return (fc > 120 || fc < 50) || (paS > 180 || paS < 80) || (sat < 90) || (temp > 39 || temp < 35);
  };

  const solicitarCamaUCI = () => {
    alert(' SOLICITUD DE CAMA UCI ENVIADA - Se ha notificado a Coordinación');
  };

  return (
    <div className="grid gap-6 grid-cols-1">
      {/* Barra de progreso */}
      <div className="card">
        <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flex: 1, alignItems: 'center' }}>
            <span style={{ fontWeight: estadoMision >= 1 ? 'bold' : 'normal', color: estadoMision >= 1 ? 'var(--color-primary)' : 'gray' }}>1️⃣ Asignada</span>
            <hr style={{ flex: 1, margin: '0 1rem', borderColor: estadoMision >= 2 ? 'var(--color-primary)' : 'gray' }} />
            <span style={{ fontWeight: estadoMision >= 2 ? 'bold' : 'normal', color: estadoMision >= 2 ? 'var(--color-primary)' : 'gray' }}>2️⃣ En ruta</span>
            <hr style={{ flex: 1, margin: '0 1rem', borderColor: estadoMision >= 3 ? 'var(--color-primary)' : 'gray' }} />
            <span style={{ fontWeight: estadoMision >= 3 ? 'bold' : 'normal', color: estadoMision >= 3 ? 'var(--color-primary)' : 'gray' }}>3️⃣ Llegada al paciente</span>
            <hr style={{ flex: 1, margin: '0 1rem', borderColor: estadoMision >= 4 ? 'var(--color-primary)' : 'gray' }} />
            <span style={{ fontWeight: estadoMision >= 4 ? 'bold' : 'normal', color: estadoMision >= 4 ? 'var(--color-primary)' : 'gray' }}>4️⃣ En hospital</span>
          </div>
          <div style={{ marginLeft: '2rem', display: 'flex', gap: '0.5rem' }}>
            {estadoMision === 1 && <button className="btn btn-primary" onClick={() => setEstadoMision(2)}><Play size={16} /> Iniciar Traslado</button>}
            {estadoMision === 2 && <button className="btn btn-primary" onClick={() => setEstadoMision(3)}><CheckCircle size={16} /> Llegué al Paciente</button>}
            {estadoMision === 3 && <button className="btn btn-primary" onClick={() => setEstadoMision(4)}><LogIn size={16} /> Entregado en Hospital</button>}
            {estadoMision === 4 && <StatusBadge status="Verde" text="✅ MISIÓN FINALIZADA" />}
          </div>
        </div>
      </div>

      {/* Tarjeta Paciente */}
      {paciente && (
        <div className="card" style={{ borderLeft: '4px solid var(--color-danger)' }}>
          <div className="card-body">
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={24} /> {paciente.nombres} {paciente.apellidos}</h2>
            <div className="grid grid-cols-3 gap-4">
              <p><strong> Documento:</strong> {paciente.documento}</p>
              <p><strong> Alergias:</strong> <span style={{ color: 'var(--color-danger)' }}>{paciente.alergias || 'Ninguna'}</span></p>
              <p><strong> Enfermedades Base:</strong> {paciente.enfermedadesBase || 'Ninguna'}</p>
              <p><strong> Seguro:</strong> {paciente.tieneSeguro ? `${paciente.tipoSeguro} ` : ' No tiene seguro'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Formulario Constantes Vitales */}
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h2 className="card-title"><Activity size={20} />  Formulario de Constantes Vitales</h2>
          {esCritico() && <button className="btn btn-danger animate-pulse-red" onClick={solicitarCamaUCI}> SOLICITAR CAMA UCI (CRÍTICO)</button>}
        </div>
        <div className="card-body">
          <form onSubmit={handleRegistrar}>
            <div className="grid grid-cols-3 gap-4">
              <div className="form-group"><label className="form-label"> FC (60-100 lpm)</label><input type="number" className="form-input" style={{ borderColor: (constantes.frecuenciaCardiaca > 120 || constantes.frecuenciaCardiaca < 50) && constantes.frecuenciaCardiaca ? 'red' : '' }} value={constantes.frecuenciaCardiaca} onChange={e => setConstantes({ ...constantes, frecuenciaCardiaca: e.target.value })} required placeholder="Ej: 75" /></div>
              <div className="form-group"><label className="form-label"> PA Sistólica (90-120)</label><input type="number" className="form-input" value={constantes.presionSistolica} onChange={e => setConstantes({ ...constantes, presionSistolica: e.target.value })} required placeholder="Ej: 110" /></div>
              <div className="form-group"><label className="form-label"> PA Diastólica (60-80)</label><input type="number" className="form-input" value={constantes.presionDiastolica} onChange={e => setConstantes({ ...constantes, presionDiastolica: e.target.value })} required placeholder="Ej: 70" /></div>
              <div className="form-group"><label className="form-label"> SatO2 % (95-100)</label><input type="number" className="form-input" style={{ borderColor: constantes.saturacionOxigeno < 90 && constantes.saturacionOxigeno ? 'red' : '' }} value={constantes.saturacionOxigeno} onChange={e => setConstantes({ ...constantes, saturacionOxigeno: e.target.value })} required placeholder="Ej: 98" /></div>
              <div className="form-group"><label className="form-label"> FR rpm (12-20)</label><input type="number" className="form-input" value={constantes.frecuenciaRespiratoria} onChange={e => setConstantes({ ...constantes, frecuenciaRespiratoria: e.target.value })} required placeholder="Ej: 16" /></div>
              <div className="form-group"><label className="form-label"> Temp °C (36.1-37.2)</label><input type="number" step="0.1" className="form-input" value={constantes.temperatura} onChange={e => setConstantes({ ...constantes, temperatura: e.target.value })} required placeholder="Ej: 36.5" /></div>
              <div className="form-group" style={{ gridColumn: 'span 3' }}>
                <label className="form-label"> Escala Glasgow (3-15)</label>
                <select className="form-select" value={constantes.glasgow} onChange={e => setConstantes({ ...constantes, glasgow: e.target.value })} required>
                  <option value="">Seleccione...</option>
                  <option value="15">15 - Normal</option>
                  <option value="14">14 - Leve</option>
                  <option value="13">13 - Leve</option>
                  <option value="12">12 - Moderado</option>
                  <option value="8">8 o menos - Coma</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}><Send size={16} /> Registrar Constante</button>
          </form>
        </div>
      </div>

      {/* Tabla de Historial de Constantes */}
      <div className="card">
        <div className="card-header"><h2 className="card-title"><BarChart2 size={20} />  Historial de Constantes Vitales</h2></div>
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={[
              { header: ' Hora', accessor: 'fechaRegistro', cell: r => new Date(r.fechaRegistro).toLocaleTimeString() },
              { header: ' FC', accessor: 'frecuenciaCardiaca' },
              { header: ' PA', accessor: (r) => `${r.presionSistolica}/${r.presionDiastolica}` },
              { header: ' SatO2', accessor: 'saturacionOxigeno', cell: r => `${r.saturacionOxigeno}%` },
              { header: ' Temp', accessor: 'temperatura', cell: r => `${r.temperatura}°C` },
              { header: ' Estado', cell: r => <StatusBadge status={(r.saturacionOxigeno < 90 || r.frecuenciaCardiaca > 120) ? 'Crítico' : 'Normal'} text={(r.saturacionOxigeno < 90 || r.frecuenciaCardiaca > 120) ? 'CRÍTICO' : 'ESTABLE'} /> }
            ]}
            data={constantesRegistradas}
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 2: Gestión de Insumos (Minifarmacia)
// ============================================================
const ParamedicoInsumos = () => {
  const [insumos, setInsumos] = useState([]);
  const [seleccionados, setSeleccionados] = useState({});

  useEffect(() => {
    const ambulanciaInfo = mockSituacionActual.find(a => a.codigoAmbulancia === 'AMB-001');
    setInsumos(ambulanciaInfo?.insumos || []);
  }, []);

  const handleConsumo = () => {
    const consumosArray = Object.keys(seleccionados).filter(k => seleccionados[k]).map(k => ({ codigoInsumo: k, cantidad: 1 }));
    if (consumosArray.length === 0) {
      alert('❌ Seleccione al menos un insumo para registrar consumo.');
      return;
    }
    alert(`✅ Consumo registrado: ${consumosArray.length} insumo(s) descontados del stock.`);
    setSeleccionados({});
  };

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Package size={20} />  Minifarmacia de la Ambulancia</h2></div>
      <div className="card-body">
        <div className="grid gap-4">
          {insumos.map((ins, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
              <input type="checkbox" onChange={e => setSeleccionados({ ...seleccionados, [ins.codigoInsumo]: e.target.checked })} />
              <label style={{ flex: 1 }}><strong>{ins.nombreInsumo}</strong> - Disponible: {ins.cantidadActual} {ins.unidadMedida} | Requerido: {ins.cantidadRequerida}</label>
              <StatusBadge status={ins.esCritico ? 'Crítico' : (ins.diferencia > 0 ? 'Atención' : 'OK')} text={ins.estado} />
            </div>
          ))}
        </div>
        <button className="btn btn-primary" onClick={handleConsumo} style={{ marginTop: '1.5rem', width: '100%' }}> Registrar Consumo Seleccionado</button>
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTE 3: Protocolos de Bioseguridad
// ============================================================
const ParamedicoBioseguridad = () => {
  const [protocolo, setProtocolo] = useState(null);

  useEffect(() => {
    setProtocolo(mockProtocoloBioseguridad);
  }, []);

  return (
    <div className="card">
      <div className="card-header"><h2 className="card-title"><Shield size={20} />  Protocolos de Bioseguridad</h2></div>
      <div className="card-body">
        {protocolo ? (
          <div>
            <h3> Nivel de Protección: {protocolo.nivelProteccion} {protocolo.nivelProteccion >= 3 ? ' ALTO' : ' NORMAL'}</h3>
            <p><strong> Procedimiento:</strong> {protocolo.procedimiento}</p>
            <p><strong> Equipo Necesario:</strong></p>
            <ul>
              {protocolo.equipoNecesario?.map((e, i) => <li key={i}> {e}</li>) || <li> Guantes de nitrilo</li>}
              <li> Mascarilla N95</li>
              <li> Protector facial</li>
            </ul>
            <p style={{ marginTop: '1rem', color: 'var(--color-info)' }}><strong> IMPORTANTE:</strong> Los residuos biológicos deben depositarse en bolsas ROJAS.</p>
          </div>
        ) : <p>Cargando protocolos...</p>}
      </div>
    </div>
  );
};

// ============================================================
// VISTA PRINCIPAL DEL PARAMÉDICO
// ============================================================
const ParamedicoView = () => (
  <div className="animate-fade-in">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <h1 style={{ fontSize: '1.5rem', margin: 0 }}> Atención Clínica - Paramédico</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/paramedico" className="btn btn-outline"> Misión Actual</Link>
        <Link to="/paramedico/insumos" className="btn btn-outline"> Minifarmacia</Link>
        <Link to="/paramedico/bioseguridad" className="btn btn-outline"> Bioseguridad</Link>
      </div>
    </div>
    <Routes>
      <Route path="/" element={<ParamedicoMision />} />
      <Route path="insumos" element={<ParamedicoInsumos />} />
      <Route path="bioseguridad" element={<ParamedicoBioseguridad />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </div>
);

export default ParamedicoView;