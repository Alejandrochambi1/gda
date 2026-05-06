import axios from 'axios';
import {
    mockAmbulancias,
    mockInsumos,
    mockSituacionActual,
    mockMisiones,
    mockConstantesVitales,
    mockAlertasCriticas,
    mockNotificaciones,
    mockHistorialUbicaciones,
    mockKPIs,
    mockDashboardKPIs,
    mockOrdenesMision,
    mockPaciente,
    mockPersonal,
    mockCertificaciones,
    mockActivo,
    mockFallasPendientes,
    mockProtocoloBioseguridad,
    mockDesinfeccion,
    mockProtocoloCalidad,
    mockCamasDisponibles,
    mockAlertasEpidemiologicas,
    mockFacturaResponse,
    simulateApiResponse
} from './mockData';

// ==================== CONFIGURACIÓN BASE ====================
const BASE_URL = 'https://gestionambulancia-production.up.railway.app/api';

export const api = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ==================== INTERCEPTORES ====================
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.code === 'ECONNABORTED') {
            console.error('⏰ Timeout - El servicio tardó demasiado en responder');
        } else if (error.response?.status === 500) {
            console.error('🔴 Error 500 - Error interno del servidor');
        } else if (error.response?.status === 404) {
            console.warn('🟡 Endpoint no encontrado (404) - Usando datos simulados');
        } else if (error.message?.includes('Network Error')) {
            console.warn('🌐 Error de red - Usando datos simulados');
        } else {
            console.error('API Error:', error.message);
        }
        // Devolvemos un objeto vacío para que safeRequest use mockData
        return Promise.reject(error);
    }
);

// ==================== FUNCIONES DE UTILIDAD ====================
export const normalizeToArray = (data, propertyName) => {
    if (Array.isArray(data)) return data;
    if (data && data[propertyName] && Array.isArray(data[propertyName])) return data[propertyName];
    if (data && data.detalle && Array.isArray(data.detalle)) return data.detalle;
    if (data && data.kpis && Array.isArray(data.kpis)) return data.kpis;
    if (data && data.insumos && Array.isArray(data.insumos)) return data.insumos;
    if (!data) return [];
    return [data];
};

export const safeRequest = async (asyncFn, mockData, fallbackValue = []) => {
    try {
        const response = await asyncFn();
        return { ...response, data: response.data || fallbackValue };
    } catch (error) {
        console.warn('Usando datos simulados para este endpoint');
        return { data: mockData || fallbackValue };
    }
};

// ==================== 1. AMBULANCIAS (CRUD) - CON MOCK ====================
export const ambulanciaService = {
    getAmbulancias: () => safeRequest(() => api.get('/Ambulancias'), mockAmbulancias),
    getAmbulanciaByCodigo: (codigo) => safeRequest(() => api.get(`/Ambulancias/${codigo}`), mockAmbulancias.find(a => a.codigo === codigo) || mockAmbulancias[0]),
    crearAmbulancia: (data) => safeRequest(() => api.post('/Ambulancias', data), { mensaje: "Simulado - Ambulancia creada", ...data }),
    actualizarAmbulancia: (codigo, kilometraje, capacidadOxigeno) => safeRequest(() => api.put(`/Ambulancias/${codigo}?kilometraje=${kilometraje}&capacidadOxigeno=${capacidadOxigeno}`), { mensaje: "Simulado - Actualizado" }),
    eliminarAmbulancia: (codigo) => safeRequest(() => api.delete(`/Ambulancias/${codigo}`), { mensaje: "Simulado - Eliminado" }),
};

// ==================== 2. INSUMOS - CON MOCK ====================
export const insumoService = {
    getInsumos: () => safeRequest(() => api.get('/Insumos'), mockInsumos),
    getInsumoByCodigo: (codigo) => safeRequest(() => api.get(`/Insumos/${codigo}`), mockInsumos.find(i => i.codigo === codigo) || mockInsumos[0]),
    crearInsumo: (data) => safeRequest(() => api.post('/Insumos', data), { mensaje: "Simulado - Insumo creado" }),
    eliminarInsumo: (codigo) => safeRequest(() => api.delete(`/Insumos/${codigo}`), { mensaje: "Simulado - Eliminado" }),
};

// ==================== 3. INVENTARIO - CON MOCK ====================
export const inventarioService = {
    getInventarioDetallado: () => safeRequest(() => api.get('/AmbulanciaInsumo/inventario-detallado'), []),
    getStockPorAmbulancia: (codigoAmbulancia) => safeRequest(() => api.get(`/AmbulanciaInsumo/stock/${codigoAmbulancia}`), []),
    asignarInsumo: (codigoAmbulancia, codigoInsumo, cantidad, lote) => safeRequest(() => api.post(`/AmbulanciaInsumo/asignar?codigoAmbulancia=${codigoAmbulancia}&codigoInsumo=${codigoInsumo}&cantidad=${cantidad}&lote=${lote}`), { mensaje: "Simulado - Insumo asignado" }),
    getSituacionActual: () => safeRequest(() => api.get('/AmbulanciaInsumo/situacion-actual'), mockSituacionActual),
    getSituacionActualPorAmbulancia: (codigoAmbulancia) => safeRequest(() => api.get(`/AmbulanciaInsumo/situacion-actual/${codigoAmbulancia}`), mockSituacionActual.find(s => s.codigoAmbulancia === codigoAmbulancia) || mockSituacionActual[0]),
    registrarConsumo: (codigoAmbulancia, consumos) => safeRequest(() => api.post(`/AmbulanciaInsumo/registrar-consumo?codigoAmbulancia=${codigoAmbulancia}`, consumos), { mensaje: "Simulado - Consumo registrado" }),
};

// ==================== 4. MISIONES - CON MOCK ====================
export const misionService = {
    getMisiones: () => safeRequest(() => api.get('/Misiones'), mockMisiones),
    getMisionById: (id) => safeRequest(() => api.get(`/Misiones/${id}`), mockMisiones.find(m => m.idMision === id) || mockMisiones[0]),
    crearMision: (data) => safeRequest(() => api.post('/Misiones', data), { mensaje: "Simulado - Misión creada" }),
    iniciarMision: (id) => safeRequest(() => api.put(`/Misiones/${id}/iniciar`), { mensaje: "Simulado - Misión iniciada" }),
    llegadaPaciente: (id) => safeRequest(() => api.put(`/Misiones/${id}/llegada-paciente`), { mensaje: "Simulado - Llegada registrada" }),
    llegadaHospital: (id) => safeRequest(() => api.put(`/Misiones/${id}/llegada-hospital`), { mensaje: "Simulado - Misión finalizada" }),

    // 10 CASOS DE USO
    getOrdenMision: (numeroSolicitud) => safeRequest(() => api.get(`/Misiones/orden-mision/${numeroSolicitud}`), { codigo: numeroSolicitud, prioridad: "ROJO", estado: "PENDIENTE" }),
    getAlertasPaciente: (documento) => safeRequest(() => api.get(`/Misiones/alertas-paciente/${documento}`), mockPaciente),
    getCamasDisponibles: (tipo) => safeRequest(() => api.get(`/Misiones/camas-disponibles/${tipo}`), mockCamasDisponibles[tipo] || mockCamasDisponibles.UCI),
    getZonasAlertaEpidemiologica: () => safeRequest(() => api.get('/Misiones/zonas-alerta-epidemiologica'), mockAlertasEpidemiologicas),
    getConstantesVitales: (idMision) => safeRequest(() => api.get(`/Misiones/constantes-vitales/${idMision}`), mockConstantesVitales),
    getProtocoloBioseguridad: (tipoResiduo) => safeRequest(() => api.get(`/Misiones/protocolo-bioseguridad/${tipoResiduo}`), mockProtocoloBioseguridad),
    getStockInsumosAmbulancia: (codigoAmbulancia) => safeRequest(() => api.get(`/Misiones/stock-insumos/${codigoAmbulancia}`), mockSituacionActual[0]?.insumos || []),
    getChecklistMantenimiento: (codigoActivo) => safeRequest(() => api.get(`/Misiones/checklist-mantenimiento/${codigoActivo}`), { vehiculo: codigoActivo, estadoGeneral: "APTO PARA SERVICIO", items: [{ item: "LUCES", estado: "OK" }] }),
    getEstadoDesinfeccion: (codigoVehiculo) => safeRequest(() => api.get(`/Misiones/estado-desinfeccion/${codigoVehiculo}`), mockDesinfeccion),
    getIndicadoresTiempoRespuesta: () => safeRequest(() => api.get('/Misiones/indicadores-tiempo-respuesta'), mockKPIs),

    validarPreMision: (data) => safeRequest(() => api.post('/Misiones/validar-pre-mision', data), { autorizado: true, mensajeGeneral: "Simulado - Autorizado" }),
    testConexionEmergencias: () => safeRequest(() => api.get('/Misiones/test-emergencias'), { conexionExitosa: false, misionesActivas: mockOrdenesMision }),
};

// ==================== 5. CONSTANTES VITALES - CON MOCK ====================
export const constantesVitalesService = {
    getConstantesPorMision: (idMision) => safeRequest(() => api.get(`/ConstantesVitales/mision/${idMision}`), mockConstantesVitales),
    getUltimaConstante: (idMision) => safeRequest(() => api.get(`/ConstantesVitales/ultimo/${idMision}`), mockConstantesVitales[0]),
    registrarConstante: (idMision, data) => safeRequest(() => api.post(`/ConstantesVitales?IdMision=${idMision}`, data), { mensaje: "Simulado - Constante registrada" }),
    registrarMultiplesConstantes: (requests) => safeRequest(() => api.post('/ConstantesVitales/registrar-multiples', requests), { mensaje: "Simulado - Registradas" }),
};

// ==================== 6. ALERTAS CRÍTICAS - CON MOCK ====================
export const alertasCriticasService = {
    getAlertasPorMision: (idMision) => safeRequest(() => api.get(`/AlertasCriticas/mision/${idMision}`), mockAlertasCriticas.filter(a => a.idMision === idMision)),
    getAlertasPendientes: () => safeRequest(() => api.get('/AlertasCriticas/pendientes'), mockAlertasCriticas.filter(a => !a.atendida)),
    getAlertasPorGravedad: (gravedad) => safeRequest(() => api.get(`/AlertasCriticas/gravedad/${gravedad}`), mockAlertasCriticas.filter(a => a.gravedad === gravedad)),
    getResumenAlertas: () => safeRequest(() => api.get('/AlertasCriticas/resumen'), { totalAlertas: mockAlertasCriticas.length, alertasPendientes: mockAlertasCriticas.filter(a => !a.atendida).length }),
    crearAlerta: (data) => safeRequest(() => api.post('/AlertasCriticas', data), { mensaje: "Simulado - Alerta creada" }),
    marcarAtendida: (idAlerta) => safeRequest(() => api.put(`/AlertasCriticas/marcar-atendida/${idAlerta}`), { mensaje: "Simulado - Atendida" }),
    marcarTodasAtendidasPorMision: (idMision) => safeRequest(() => api.put(`/AlertasCriticas/marcar-todas-atendidas/${idMision}`), { mensaje: "Simulado - Todas atendidas" }),
};

// ==================== 7. NOTIFICACIONES - CON MOCK ====================
export const notificacionesService = {
    getNotificacionesPorMision: (idMision) => safeRequest(() => api.get(`/Notificaciones/mision/${idMision}`), mockNotificaciones.filter(n => n.idMision === idMision)),
    getNotificacionesPendientes: () => safeRequest(() => api.get('/Notificaciones/pendientes'), []),
    enviarNotificacion: (data) => safeRequest(() => api.post('/Notificaciones', data), { mensaje: "Simulado - Notificación enviada" }),
};

// ==================== 8. HISTORIAL UBICACIÓN - CON MOCK ====================
export const historialUbicacionService = {
    getHistorialPorMision: (idMision) => safeRequest(() => api.get(`/HistorialUbicacion/mision/${idMision}`), mockHistorialUbicaciones.filter(h => h.idMision === idMision)),
    getHistorialPorAmbulancia: (idAmbulancia, desde, hasta) => safeRequest(() => api.get(`/HistorialUbicacion/ambulancia/${idAmbulancia}`), mockHistorialUbicaciones.filter(h => h.idAmbulancia === idAmbulancia)),
    getUltimaUbicacion: (idMision) => safeRequest(() => api.get(`/HistorialUbicacion/ultima/${idMision}`), mockHistorialUbicaciones.find(h => h.idMision === idMision)),
    registrarUbicacion: (data) => safeRequest(() => api.post('/HistorialUbicacion', data), { mensaje: "Simulado - Ubicación registrada" }),
};

// ==================== 9. REPORTES - CON MOCK ====================
export const reportesService = {
    getAmbulanciasConStock: () => safeRequest(() => api.get('/Reportes/ambulancias-con-stock'), mockSituacionActual),
    getMisionesPorPrioridad: () => safeRequest(() => api.get('/Reportes/misiones-por-prioridad'), mockKPIs.kpis),
    getStockTotalPorAmbulancia: () => safeRequest(() => api.get('/Reportes/stock-total-por-ambulancia'), mockSituacionActual.map(s => ({ ambulancia: s.codigoAmbulancia, stockTotal: s.resumen.totalInsumosActuales }))),
    buscarMision: (numeroSolicitud) => safeRequest(() => api.get(`/Reportes/buscar-mision/${numeroSolicitud}`), mockMisiones.find(m => m.numeroSolicitud === numeroSolicitud)),
    getAmbulanciasSinInsumos: () => safeRequest(() => api.get('/Reportes/ambulancias-sin-insumos'), mockSituacionActual.filter(s => s.resumen.requiereReposicionUrgente).map(s => ({ codigo: s.codigoAmbulancia }))),
    getDashboardKPIs: () => safeRequest(() => api.get('/Reportes/dashboard'), mockDashboardKPIs),
};

// ==================== 10. SERVICIOS EXTERNOS - CON MOCK ====================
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
    getProtocoloPorPrioridad: (prioridad) => safeRequest(() => api.get(`/Misiones/protocolo-calidad/${prioridad}`), mockProtocoloCalidad),
};

export const logisticaExternoService = {
    getCamasDisponibles: (tipo) => misionService.getCamasDisponibles(tipo),
    getSituacionActualAmbulancias: () => inventarioService.getSituacionActual(),
};

export const epidemiologiaExternoService = {
    getAlertasActivas: () => misionService.getZonasAlertaEpidemiologica(),
};

export const rrhhService = {
    getPersonalActivo: async () => ({ data: mockPersonal.filter(p => p.activo) }),
    getCertificaciones: async (documento) => ({ data: { ...mockCertificaciones, documento } }),
    getPersonalPorRol: async (rol) => ({ data: mockPersonal.filter(p => p.rol === rol && p.activo) })
};

export const facturacionService = {
    enviarFacturaMision: async (reporteData) => {
        console.log("📄 Enviando factura a Facturación:", reporteData);
        return { data: mockFacturaResponse };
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