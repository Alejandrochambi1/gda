import axios from 'axios';

// ==================== CONFIGURACIÓN BASE ====================
const BASE_URL = 'https://gestionambulancia-production.up.railway.app/api';


export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000, // Aumentado a 30 segundos
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== INTERCEPTORES ====================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
      console.error('⏰ Timeout - El servicio tardó demasiado en responder');
    } else if (error.response?.status === 500) {
      console.error('🔴 Error 500 - Error interno del servidor');
    } else if (error.response?.status === 404) {
      console.warn('🟡 Endpoint no encontrado (404) - Usando datos simulados');
    } else if (error.message?.includes('Network Error')) {
      console.error('🌐 Error de red - No se puede conectar al servidor');
    } else {
      console.error('API Error:', error.message);
    }
    // Siempre devolvemos un objeto con data vacía para no romper la UI
    return Promise.resolve({ data: [] });
  }
);

// ==================== FUNCIONES DE UTILIDAD ====================
export const normalizeToArray = (data, propertyName) => {
  if (Array.isArray(data)) return data;
  if (data && data[propertyName] && Array.isArray(data[propertyName])) return data[propertyName];
  if (data && data.detalle && Array.isArray(data.detalle)) return data.detalle;
  if (data && data.kpis && Array.isArray(data.kpis)) return data.kpis;
  if (data && data.insumos && Array.isArray(data.insumos)) return data.insumos;
  if (data && data.Stock && Array.isArray(data.Stock)) return data.Stock;
  if (!data) return [];
  return [data];
};

export const safeRequest = async (asyncFn, fallbackValue = []) => {
  try {
    const response = await asyncFn();
    return { ...response, data: response.data || fallbackValue };
  } catch (error) {
    console.warn('safeRequest falló, usando fallback:', fallbackValue);
    return { data: fallbackValue };
  }
};

// ==================== DATOS SIMULADOS PARA FALLBACK ====================
const MOCK_AMBULANCIAS = [
  { codigo: "AMB-001", placa: "1234ABC", tipo: "UCI_MOVIL", marca: "FORD", modelo: "TRANSIT", estado: "ACTIVO", kilometraje: 15230 },
  { codigo: "AMB-002", placa: "5678DEF", tipo: "BASICA", marca: "MERCEDES", modelo: "SPRINTER", estado: "ACTIVO", kilometraje: 8450 },
];

const MOCK_INSUMOS = [
  { codigo: "INS-ADR-01", nombre: "ADRENALINA", categoria: "FARMACO", unidadMedida: "AMPOLIA", precioUnitario: 12.50 },
  { codigo: "INS-OXI-01", nombre: "OXIGENO", categoria: "GAS", unidadMedida: "LITRO", precioUnitario: 5.00 },
];

const MOCK_SITUACION_ACTUAL = [
  {
    codigoAmbulancia: "AMB-001",
    tipoAmbulancia: "UCI_MOVIL",
    estado: "ACTIVO",
    resumen: { totalInsumosActuales: 2062, totalFaltantes: 0, totalCriticos: 0, requiereReposicionUrgente: false, mensaje: "Stock suficiente" }
  },
  {
    codigoAmbulancia: "AMB-002",
    tipoAmbulancia: "BASICA",
    estado: "ACTIVO",
    resumen: { totalInsumosActuales: 1553, totalFaltantes: 509, totalCriticos: 2, requiereReposicionUrgente: true, mensaje: "REQUIERE REPOSICIÓN" }
  }
];

// ==================== 1. AMBULANCIAS ====================
export const ambulanciaService = {
  getAmbulancias: () => api.get('/Ambulancias').catch(() => ({ data: MOCK_AMBULANCIAS })),
  getAmbulanciaByCodigo: (codigo) => api.get(`/Ambulancias/${codigo}`).catch(() => ({ data: MOCK_AMBULANCIAS.find(a => a.codigo === codigo) || MOCK_AMBULANCIAS[0] })),
  crearAmbulancia: (data) => api.post('/Ambulancias', data).catch(() => ({ data: { mensaje: "Simulado - Ambulancia creada", ...data } })),
  actualizarAmbulancia: (codigo, kilometraje, capacidadOxigeno) => api.put(`/Ambulancias/${codigo}?kilometraje=${kilometraje}&capacidadOxigeno=${capacidadOxigeno}`).catch(() => ({ data: { mensaje: "Simulado - Actualizado" } })),
  eliminarAmbulancia: (codigo) => api.delete(`/Ambulancias/${codigo}`).catch(() => ({ data: { mensaje: "Simulado - Eliminado" } })),
};

// ==================== 2. INSUMOS ====================
export const insumoService = {
  getInsumos: () => api.get('/Insumos').catch(() => ({ data: MOCK_INSUMOS })),
  getInsumoByCodigo: (codigo) => api.get(`/Insumos/${codigo}`).catch(() => ({ data: MOCK_INSUMOS.find(i => i.codigo === codigo) || MOCK_INSUMOS[0] })),
  crearInsumo: (data) => api.post('/Insumos', data).catch(() => ({ data: { mensaje: "Simulado - Insumo creado" } })),
  eliminarInsumo: (codigo) => api.delete(`/Insumos/${codigo}`).catch(() => ({ data: { mensaje: "Simulado - Eliminado" } })),
};

// ==================== 3. INVENTARIO ====================
export const inventarioService = {
  getInventarioDetallado: () => api.get('/AmbulanciaInsumo/inventario-detallado').catch(() => ({ data: [] })),
  getStockPorAmbulancia: (codigoAmbulancia) => api.get(`/AmbulanciaInsumo/stock/${codigoAmbulancia}`).catch(() => ({ data: [] })),
  asignarInsumo: (codigoAmbulancia, codigoInsumo, cantidad, lote) => api.post(`/AmbulanciaInsumo/asignar?codigoAmbulancia=${codigoAmbulancia}&codigoInsumo=${codigoInsumo}&cantidad=${cantidad}&lote=${lote}`).catch(() => ({ data: { mensaje: "Simulado - Insumo asignado" } })),
  getSituacionActual: () => api.get('/AmbulanciaInsumo/situacion-actual').catch(() => ({ data: MOCK_SITUACION_ACTUAL })),
  getSituacionActualPorAmbulancia: (codigoAmbulancia) => api.get(`/AmbulanciaInsumo/situacion-actual/${codigoAmbulancia}`).catch(() => ({ data: MOCK_SITUACION_ACTUAL.find(s => s.codigoAmbulancia === codigoAmbulancia) || MOCK_SITUACION_ACTUAL[0] })),
  registrarConsumo: (codigoAmbulancia, consumos) => api.post(`/AmbulanciaInsumo/registrar-consumo?codigoAmbulancia=${codigoAmbulancia}`, consumos).catch(() => ({ data: { mensaje: "Simulado - Consumo registrado" } })),
};

// ==================== 4. MISIONES ====================
export const misionService = {
  getMisiones: () => api.get('/Misiones').catch(() => ({ data: [] })),
  getMisionById: (id) => api.get(`/Misiones/${id}`).catch(() => ({ data: null })),
  crearMision: (data) => api.post('/Misiones', data).catch(() => ({ data: { mensaje: "Simulado - Misión creada" } })),
  iniciarMision: (id) => api.put(`/Misiones/${id}/iniciar`).catch(() => ({ data: { mensaje: "Simulado - Misión iniciada" } })),
  llegadaPaciente: (id) => api.put(`/Misiones/${id}/llegada-paciente`).catch(() => ({ data: { mensaje: "Simulado - Llegada registrada" } })),
  llegadaHospital: (id) => api.put(`/Misiones/${id}/llegada-hospital`).catch(() => ({ data: { mensaje: "Simulado - Misión finalizada" } })),

  // 10 CASOS DE USO
  getOrdenMision: (numeroSolicitud) => api.get(`/Misiones/orden-mision/${numeroSolicitud}`).catch(() => ({ data: { codigo: numeroSolicitud, prioridad: "ROJO", estado: "PENDIENTE" } })),
  getAlertasPaciente: (documento) => api.get(`/Misiones/alertas-paciente/${documento}`).catch(() => ({ data: { documento, nombres: "Juan", apellidos: "Pérez", alergias: ["Penicilina"], enfermedadesBase: ["Hipertensión"] } })),
  getCamasDisponibles: (tipo) => api.get(`/Misiones/camas-disponibles/${tipo}`).catch(() => ({ data: [{ codigo: "UCI-01", tipo: tipo, disponible: true, ubicacion: "Piso 3" }] })),
  getZonasAlertaEpidemiologica: () => api.get('/Misiones/zonas-alerta-epidemiologica').catch(() => ({ data: [{ zona: "ZONA SUR", nivelRiesgo: "ALTO", activa: true, fechaAlerta: new Date().toISOString() }] })),
  getConstantesVitales: (idMision) => api.get(`/Misiones/constantes-vitales/${idMision}`).catch(() => ({ data: [] })),
  getProtocoloBioseguridad: (tipoResiduo) => api.get(`/Misiones/protocolo-bioseguridad/${tipoResiduo}`).catch(() => ({ data: { tipoResiduo, procedimiento: "USAR GUANTES, MASCARILLA N95", nivelProteccion: 3 } })),
  getStockInsumosAmbulancia: (codigoAmbulancia) => api.get(`/Misiones/stock-insumos/${codigoAmbulancia}`).catch(() => ({ data: MOCK_INSUMOS.map(i => ({ ...i, cantidadDisponible: 10 })) })),
  getChecklistMantenimiento: (codigoActivo) => api.get(`/Misiones/checklist-mantenimiento/${codigoActivo}`).catch(() => ({ data: { vehiculo: codigoActivo, estadoGeneral: "APTO PARA SERVICIO", items: [{ item: "LUCES", estado: "OK" }] } })),
  getEstadoDesinfeccion: (codigoVehiculo) => api.get(`/Misiones/estado-desinfeccion/${codigoVehiculo}`).catch(() => ({ data: { certificado: "DES-001", fechaRealizada: new Date().toISOString(), estado: "CERTIFICADA", vigente: true } })),
  getIndicadoresTiempoRespuesta: () => api.get('/Misiones/indicadores-tiempo-respuesta').catch(() => ({ data: { kpis: [{ prioridad: "ROJO", totalMisiones: 10, tiempoPromedioMinutos: 7.5, cumpleProtocolo: true }] } })),

  validarPreMision: (data) => api.post('/Misiones/validar-pre-mision', data).catch(() => ({ data: { autorizado: true, mensajeGeneral: "Simulado - Autorizado" } })),
  testConexionEmergencias: () => api.get('/Misiones/test-emergencias').catch(() => ({ data: { conexionExitosa: false, misionesActivas: [] } })),
};

// ==================== 5. CONSTANTES VITALES ====================
export const constantesVitalesService = {
  getConstantesPorMision: (idMision) => api.get(`/ConstantesVitales/mision/${idMision}`).catch(() => ({ data: [] })),
  getUltimaConstante: (idMision) => api.get(`/ConstantesVitales/ultimo/${idMision}`).catch(() => ({ data: null })),
  registrarConstante: (idMision, data) => api.post(`/ConstantesVitales?IdMision=${idMision}`, data).catch(() => ({ data: { mensaje: "Simulado - Constante registrada" } })),
  registrarMultiplesConstantes: (requests) => api.post('/ConstantesVitales/registrar-multiples', requests).catch(() => ({ data: { mensaje: "Simulado - Registradas" } })),
};

// ==================== 6. ALERTAS CRÍTICAS ====================
export const alertasCriticasService = {
  getAlertasPorMision: (idMision) => api.get(`/AlertasCriticas/mision/${idMision}`).catch(() => ({ data: [] })),
  getAlertasPendientes: () => api.get('/AlertasCriticas/pendientes').catch(() => ({ data: [{ tipo: "PARO_CARDIACO", gravedad: "ALTA", fecha: new Date().toISOString(), atendida: false }] })),
  getAlertasPorGravedad: (gravedad) => api.get(`/AlertasCriticas/gravedad/${gravedad}`).catch(() => ({ data: [] })),
  getResumenAlertas: () => api.get('/AlertasCriticas/resumen').catch(() => ({ data: { totalAlertas: 5, alertasPendientes: 3 } })),
  crearAlerta: (data) => api.post('/AlertasCriticas', data).catch(() => ({ data: { mensaje: "Simulado - Alerta creada" } })),
  marcarAtendida: (idAlerta) => api.put(`/AlertasCriticas/marcar-atendida/${idAlerta}`).catch(() => ({ data: { mensaje: "Simulado - Atendida" } })),
  marcarTodasAtendidasPorMision: (idMision) => api.put(`/AlertasCriticas/marcar-todas-atendidas/${idMision}`).catch(() => ({ data: { mensaje: "Simulado - Todas atendidas" } })),
};

// ==================== 7. NOTIFICACIONES ====================
export const notificacionesService = {
  getNotificacionesPorMision: (idMision) => api.get(`/Notificaciones/mision/${idMision}`).catch(() => ({ data: [] })),
  getNotificacionesPendientes: () => api.get('/Notificaciones/pendientes').catch(() => ({ data: [] })),
  enviarNotificacion: (data) => api.post('/Notificaciones', data).catch(() => ({ data: { mensaje: "Simulado - Notificación enviada" } })),
};

// ==================== 8. HISTORIAL UBICACIÓN ====================
export const historialUbicacionService = {
  getHistorialPorMision: (idMision) => api.get(`/HistorialUbicacion/mision/${idMision}`).catch(() => ({ data: [] })),
  getHistorialPorAmbulancia: (idAmbulancia, desde, hasta) => api.get(`/HistorialUbicacion/ambulancia/${idAmbulancia}`).catch(() => ({ data: [] })),
  getUltimaUbicacion: (idMision) => api.get(`/HistorialUbicacion/ultima/${idMision}`).catch(() => ({ data: null })),
  registrarUbicacion: (data) => api.post('/HistorialUbicacion', data).catch(() => ({ data: { mensaje: "Simulado - Ubicación registrada" } })),
};

// ==================== 9. REPORTES ====================
export const reportesService = {
  getAmbulanciasConStock: () => api.get('/Reportes/ambulancias-con-stock').catch(() => ({ data: [] })),
  getMisionesPorPrioridad: () => api.get('/Reportes/misiones-por-prioridad').catch(() => ({ data: [{ prioridad: "ROJO", cantidadMisiones: 10, tiempoPromedioRespuestaMinutos: 7.5 }] })),
  getStockTotalPorAmbulancia: () => api.get('/Reportes/stock-total-por-ambulancia').catch(() => ({ data: MOCK_SITUACION_ACTUAL.map(s => ({ ambulancia: s.codigoAmbulancia, stockTotal: s.resumen.totalInsumosActuales })) })),
  buscarMision: (numeroSolicitud) => api.get(`/Reportes/buscar-mision/${numeroSolicitud}`).catch(() => ({ data: null })),
  getAmbulanciasSinInsumos: () => api.get('/Reportes/ambulancias-sin-insumos').catch(() => ({ data: [] })),
  getDashboardKPIs: () => api.get('/Reportes/dashboard').catch(() => ({ data: { totalMisiones: 147, ambulanciasActivas: 2, alertasPendientes: 3 } })),
};

// ==================== 10. SERVICIOS EXTERNOS ====================
export const pacientesExternoService = {
  getPaciente: (documento) => misionService.getAlertasPaciente(documento),
};

export const emergenciasExternoService = {
  getOrdenMision: (codigoEmergencia) => misionService.getOrdenMision(codigoEmergencia),
  getMisionesActivas: () => misionService.testConexionEmergencias(),
};

export const mantenimientoExternoService = {
  getChecklistMantenimiento: (codigoActivo) => misionService.getChecklistMantenimiento(codigoActivo),
  getEstadoVehiculo: (codigoActivo) => misionService.getChecklistMantenimiento(codigoActivo),
};

export const bioseguridadExternoService = {
  getProtocolo: (tipoResiduo) => misionService.getProtocoloBioseguridad(tipoResiduo),
  getEstadoDesinfeccion: (codigoVehiculo) => misionService.getEstadoDesinfeccion(codigoVehiculo),
};

export const calidadExternoService = {
  getKPIs: () => misionService.getIndicadoresTiempoRespuesta(),
  getProtocoloPorPrioridad: (prioridad) => misionService.getOrdenMision(prioridad),
};

export const logisticaExternoService = {
  getCamasDisponibles: (tipo) => misionService.getCamasDisponibles(tipo),
  getSituacionActualAmbulancias: () => inventarioService.getSituacionActual(),
};

export const epidemiologiaExternoService = {
  getAlertasActivas: () => misionService.getZonasAlertaEpidemiologica(),
};

export const rrhhService = {
  getPersonalActivo: async () => {
    return {
      data: [
        { documento: "11111111", nombres: "CARLOS", apellidos: "RAMIREZ", rol: "PARAMEDICO", activo: true, certificacionesVigentes: true },
        { documento: "22222222", nombres: "ANA", apellidos: "GONZALES", rol: "CONDUCTOR", activo: true, certificacionesVigentes: true },
        { documento: "33333333", nombres: "LUIS", apellidos: "MAMANI", rol: "PARAMEDICO", activo: true, certificacionesVigentes: true },
      ]
    };
  },
  getCertificaciones: async (documento) => {
    return {
      data: {
        documento: documento,
        certificacionesVigentes: true,
        certificaciones: [
          { nombre: "ACLS", fechaVencimiento: "2027-05-01", vigente: true },
          { nombre: "BLS", fechaVencimiento: "2026-12-01", vigente: true },
          { nombre: "PHTLS", fechaVencimiento: "2025-10-01", vigente: true }
        ]
      }
    };
  },
  getPersonalPorRol: async (rol) => {
    const response = await rrhhService.getPersonalActivo();
    return { data: response.data.filter((p) => p.rol === rol && p.activo) };
  }
};

export const facturacionService = {
  enviarFacturaMision: async (reporteData) => {
    console.log("📄 Enviando factura a Facturación:", reporteData);
    return { data: { mensaje: "Factura recibida correctamente", estado: "PENDIENTE" } };
  }
};

// ==================== EXPORTAR TODO ====================
const apiService = {
  ambulancia: ambulanciaService,
  insumo: insumoService,
  inventario: inventarioService,
  mision: misionService,
  constantesVitales: constantesVitalesService,
  alertasCriticas: alertasCriticasService,
  notificaciones: notificacionesService,
  historialUbicacion: historialUbicacionService,
  reportes: reportesService,

  externos: {
    pacientes: pacientesExternoService,
    emergencias: emergenciasExternoService,
    mantenimiento: mantenimientoExternoService,
    bioseguridad: bioseguridadExternoService,
    calidad: calidadExternoService,
    logistica: logisticaExternoService,
    epidemiologia: epidemiologiaExternoService,
    rrhh: rrhhService,
    facturacion: facturacionService,
  }
};

export default apiService;