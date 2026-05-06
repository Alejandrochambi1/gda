// ============================================================
// MOCK DATA COMPLETO PARA GESTIÓN DE AMBULANCIAS (GDA)
// Fecha: 2026-05-06
// ============================================================

// ============================================================
// 1. AMBULANCIAS
// ============================================================
export const mockAmbulancias = [
    {
        codigo: "AMB-001",
        placa: "1234ABC",
        tipo: "UCI_MOVIL",
        marca: "FORD",
        modelo: "TRANSIT",
        anioFabricacion: 2020,
        capacidadOxigenoLitros: 2000,
        tieneDesfibrilador: true,
        kilometraje: 15230,
        estado: "ACTIVO"
    },
    {
        codigo: "AMB-002",
        placa: "5678DEF",
        tipo: "BASICA",
        marca: "MERCEDES",
        modelo: "SPRINTER",
        anioFabricacion: 2021,
        capacidadOxigenoLitros: 1000,
        tieneDesfibrilador: false,
        kilometraje: 8450,
        estado: "ACTIVO"
    },
    {
        codigo: "AMB-003",
        placa: "9101GHI",
        tipo: "UCI_MOVIL",
        marca: "TOYOTA",
        modelo: "HILUX",
        anioFabricacion: 2022,
        capacidadOxigenoLitros: 2500,
        tieneDesfibrilador: true,
        kilometraje: 3200,
        estado: "MANTENIMIENTO"
    }
];

// ============================================================
// 2. INSUMOS (Catálogo)
// ============================================================
export const mockInsumos = [
    { codigo: "INS-ADR-01", nombre: "ADRENALINA", categoria: "FARMACO", unidadMedida: "AMPOLIA", precioUnitario: 12.50, stockMinimo: 5, estado: "ACTIVO" },
    { codigo: "INS-OXI-01", nombre: "OXIGENO", categoria: "GAS", unidadMedida: "LITRO", precioUnitario: 5.00, stockMinimo: 500, estado: "ACTIVO" },
    { codigo: "INS-GAS-01", nombre: "GASA ESTERIL", categoria: "CURACION", unidadMedida: "UNIDAD", precioUnitario: 0.50, stockMinimo: 20, estado: "ACTIVO" },
    { codigo: "INS-SAN-01", nombre: "SANGRE TIPO O+", categoria: "HEMODERIVADO", unidadMedida: "UNIDAD", precioUnitario: 150.00, stockMinimo: 2, estado: "ACTIVO" },
    { codigo: "INS-JER-01", nombre: "JERINGA 10ml", categoria: "EQUIPO", unidadMedida: "UNIDAD", precioUnitario: 0.80, stockMinimo: 30, estado: "ACTIVO" }
];

// ============================================================
// 3. PLANTILLA DE INSUMOS (lo que CADA ambulancia DEBE tener)
// ============================================================
export const mockPlantillaInsumos = [
    { codigoInsumo: "INS-ADR-01", nombreInsumo: "ADRENALINA", cantidadRequerida: 10, nivelCritico: 3 },
    { codigoInsumo: "INS-OXI-01", nombreInsumo: "OXIGENO", cantidadRequerida: 2000, nivelCritico: 500 },
    { codigoInsumo: "INS-GAS-01", nombreInsumo: "GASA ESTERIL", cantidadRequerida: 50, nivelCritico: 10 },
    { codigoInsumo: "INS-SAN-01", nombreInsumo: "SANGRE TIPO O+", cantidadRequerida: 2, nivelCritico: 1 },
    { codigoInsumo: "INS-JER-01", nombreInsumo: "JERINGA 10ml", cantidadRequerida: 30, nivelCritico: 10 }
];

// ============================================================
// 4. STOCK ACTUAL POR AMBULANCIA (SITUACIÓN ACTUAL)
// ============================================================
export const mockSituacionActual = [
    {
        codigoAmbulancia: "AMB-001",
        tipoAmbulancia: "UCI_MOVIL",
        estado: "ACTIVO",
        fechaConsulta: new Date().toISOString(),
        insumos: [
            { codigoInsumo: "INS-ADR-01", nombreInsumo: "ADRENALINA", cantidadRequerida: 10, cantidadActual: 10, diferencia: 0, estado: "OK", esCritico: false, cantidadAReponer: 0 },
            { codigoInsumo: "INS-OXI-01", nombreInsumo: "OXIGENO", cantidadRequerida: 2000, cantidadActual: 1850, diferencia: -150, estado: "FALTANTE", esCritico: false, cantidadAReponer: 150 },
            { codigoInsumo: "INS-GAS-01", nombreInsumo: "GASA ESTERIL", cantidadRequerida: 50, cantidadActual: 48, diferencia: -2, estado: "FALTANTE", esCritico: false, cantidadAReponer: 2 },
            { codigoInsumo: "INS-SAN-01", nombreInsumo: "SANGRE TIPO O+", cantidadRequerida: 2, cantidadActual: 2, diferencia: 0, estado: "OK", esCritico: false, cantidadAReponer: 0 },
            { codigoInsumo: "INS-JER-01", nombreInsumo: "JERINGA 10ml", cantidadRequerida: 30, cantidadActual: 28, diferencia: -2, estado: "FALTANTE", esCritico: false, cantidadAReponer: 2 }
        ],
        resumen: {
            totalInsumosRequeridos: 5,
            totalInsumosActuales: 1938,
            totalFaltantes: 154,
            totalCriticos: 0,
            requiereReposicionUrgente: false,
            mensaje: "✓ Stock suficiente - Faltantes menores"
        }
    },
    {
        codigoAmbulancia: "AMB-002",
        tipoAmbulancia: "BASICA",
        estado: "ACTIVO",
        fechaConsulta: new Date().toISOString(),
        insumos: [
            { codigoInsumo: "INS-ADR-01", nombreInsumo: "ADRENALINA", cantidadRequerida: 10, cantidadActual: 3, diferencia: -7, estado: "FALTANTE", esCritico: true, cantidadAReponer: 7 },
            { codigoInsumo: "INS-OXI-01", nombreInsumo: "OXIGENO", cantidadRequerida: 2000, cantidadActual: 450, diferencia: -1550, estado: "FALTANTE", esCritico: true, cantidadAReponer: 1550 },
            { codigoInsumo: "INS-GAS-01", nombreInsumo: "GASA ESTERIL", cantidadRequerida: 50, cantidadActual: 35, diferencia: -15, estado: "FALTANTE", esCritico: false, cantidadAReponer: 15 },
            { codigoInsumo: "INS-SAN-01", nombreInsumo: "SANGRE TIPO O+", cantidadRequerida: 2, cantidadActual: 0, diferencia: -2, estado: "FALTANTE", esCritico: true, cantidadAReponer: 2 },
            { codigoInsumo: "INS-JER-01", nombreInsumo: "JERINGA 10ml", cantidadRequerida: 30, cantidadActual: 18, diferencia: -12, estado: "FALTANTE", esCritico: false, cantidadAReponer: 12 }
        ],
        resumen: {
            totalInsumosRequeridos: 5,
            totalInsumosActuales: 506,
            totalFaltantes: 1586,
            totalCriticos: 3,
            requiereReposicionUrgente: true,
            mensaje: "⚠️ REQUIERE REPOSICIÓN URGENTE: Faltan 1586 unidades en 3 insumos críticos"
        }
    },
    {
        codigoAmbulancia: "AMB-003",
        tipoAmbulancia: "UCI_MOVIL",
        estado: "MANTENIMIENTO",
        fechaConsulta: new Date().toISOString(),
        insumos: [],
        resumen: {
            totalInsumosRequeridos: 0,
            totalInsumosActuales: 0,
            totalFaltantes: 0,
            totalCriticos: 0,
            requiereReposicionUrgente: false,
            mensaje: "🔧 UNIDAD EN MANTENIMIENTO - NO OPERATIVA"
        }
    }
];

// ============================================================
// 5. MISIONES
// ============================================================
export const mockMisiones = [
    {
        idMision: 1,
        numeroSolicitud: "SOL-2026-001",
        fechaHoraLlamada: "2026-05-06T08:30:00Z",
        prioridad: "ROJO",
        estado: "FINALIZADA",
        distanciaKm: 5.2,
        tiempoRespuestaSegundos: 420,
        observaciones: "PACIENTE CON PARO CARDIACO"
    },
    {
        idMision: 2,
        numeroSolicitud: "SOL-2026-002",
        fechaHoraLlamada: "2026-05-06T10:15:00Z",
        prioridad: "AMARILLO",
        estado: "EN_CURSO",
        distanciaKm: 3.8,
        tiempoRespuestaSegundos: null,
        observaciones: "FRACTURA DE BRAZO"
    },
    {
        idMision: 3,
        numeroSolicitud: "SOL-2026-003",
        fechaHoraLlamada: "2026-05-05T14:20:00Z",
        prioridad: "VERDE",
        estado: "FINALIZADA",
        distanciaKm: 7.5,
        tiempoRespuestaSegundos: 1200,
        observaciones: "TRASLADO PROGRAMADO"
    }
];

// ============================================================
// 6. CONSTANTES VITALES
// ============================================================
export const mockConstantesVitales = [
    {
        idConstante: 1,
        idMision: 1,
        fechaRegistro: "2026-05-06T08:35:00Z",
        frecuenciaCardiaca: 0,
        presionSistolica: 60,
        presionDiastolica: 40,
        saturacionOxigeno: 72,
        frecuenciaRespiratoria: 0,
        temperatura: 36.2,
        glasgow: 3
    },
    {
        idConstante: 2,
        idMision: 1,
        fechaRegistro: "2026-05-06T08:42:00Z",
        frecuenciaCardiaca: 45,
        presionSistolica: 85,
        presionDiastolica: 55,
        saturacionOxigeno: 88,
        frecuenciaRespiratoria: 12,
        temperatura: 36.5,
        glasgow: 8
    }
];

// ============================================================
// 7. ALERTAS CRÍTICAS
// ============================================================
export const mockAlertasCriticas = [
    {
        idAlerta: 1,
        idMision: 1,
        tipo: "UCI",
        gravedad: "ALTA",
        fechaAlerta: "2026-05-06T08:40:00Z",
        atendida: true
    },
    {
        idAlerta: 2,
        idMision: 2,
        tipo: "HEMORRAGIA",
        gravedad: "ALTA",
        fechaAlerta: "2026-05-06T10:20:00Z",
        atendida: false
    },
    {
        idAlerta: 3,
        idMision: null,
        tipo: "EPIDEMIA",
        gravedad: "MEDIA",
        fechaAlerta: "2026-05-05T09:00:00Z",
        atendida: false
    }
];

// ============================================================
// 8. NOTIFICACIONES
// ============================================================
export const mockNotificaciones = [
    {
        idNotificacion: 1,
        idMision: 1,
        destinatario: "CARLOS RAMIREZ",
        mensaje: "Nueva misión asignada - Código SOL-2026-001",
        canal: "WHATSAPP",
        fechaEnvio: "2026-05-06T08:32:00Z",
        enviada: true
    },
    {
        idNotificacion: 2,
        idMision: 2,
        destinatario: "ANA GONZALES",
        mensaje: "Nueva misión asignada - Código SOL-2026-002",
        canal: "SMS",
        fechaEnvio: "2026-05-06T10:18:00Z",
        enviada: true
    }
];

// ============================================================
// 9. UBICACIONES GPS (HISTORIAL)
// ============================================================
export const mockHistorialUbicaciones = [
    {
        idHistorial: 1,
        idMision: 1,
        idAmbulancia: 1,
        fechaHora: "2026-05-06T08:33:00Z",
        latitud: -17.3935,
        longitud: -66.1570,
        velocidadKmh: 65
    },
    {
        idHistorial: 2,
        idMision: 1,
        idAmbulancia: 1,
        fechaHora: "2026-05-06T08:38:00Z",
        latitud: -17.3880,
        longitud: -66.1500,
        velocidadKmh: 55
    },
    {
        idHistorial: 3,
        idMision: 1,
        idAmbulancia: 1,
        fechaHora: "2026-05-06T08:42:00Z",
        latitud: -17.3845,
        longitud: -66.1468,
        velocidadKmh: 0
    }
];

// ============================================================
// 10. REPORTES Y KPIs
// ============================================================
export const mockKPIs = {
    kpis: [
        { prioridad: "ROJO", totalMisiones: 12, tiempoPromedioMinutos: 7.5, tiempoMaximoPermitidoMinutos: 8, cumpleProtocolo: true },
        { prioridad: "AMARILLO", totalMisiones: 25, tiempoPromedioMinutos: 13.2, tiempoMaximoPermitidoMinutos: 15, cumpleProtocolo: true },
        { prioridad: "VERDE", totalMisiones: 38, tiempoPromedioMinutos: 22.5, tiempoMaximoPermitidoMinutos: 30, cumpleProtocolo: true }
    ],
    tasaCumplimientoGlobal: 100,
    fechaEvaluacion: new Date().toISOString(),
    totalMisionesAnalizadas: 75
};

export const mockDashboardKPIs = {
    totalMisiones: 75,
    misionesFinalizadas: 70,
    misionesEnCurso: 5,
    tasaFinalizacion: 93.3,
    totalAmbulancias: 3,
    ambulanciasConStock: 2,
    ambulanciasSinStock: 1,
    porcentajeStock: 66.7,
    alertasPendientes: 2,
    notificacionesPendientes: 0,
    tiempoPromedioRespuestaMinutos: 14.4,
    tiempoPromedioRespuestaSegundos: 864
};

// ============================================================
// 11. SERVICIOS EXTERNOS (SIMULADOS)
// ============================================================

// 11.1 Emergencias (#2)
export const mockOrdenesMision = [
    {
        codigo: "EMG-001",
        prioridad: "ROJO",
        ubicacion: "AV. AMERICA #123, ZONA SUR",
        observaciones: "Paciente inconsciente, posible paro cardiaco"
    },
    {
        codigo: "EMG-002",
        prioridad: "AMARILLO",
        ubicacion: "CALLE 16 #456, ZONA CENTRO",
        observaciones: "Paciente con fractura expuesta"
    }
];

// 11.2 Gestión de Pacientes (#1)
export const mockPaciente = {
    documento: "12345678",
    nombres: "JUAN CARLOS",
    apellidos: "PEREZ MAMANI",
    alergias: "PENICILINA",
    enfermedadesBase: "HIPERTENSION, DIABETES TIPO 2",
    tieneSeguro: true,
    tipoSeguro: "SOLIDARIO"
};

// 11.3 Recursos Humanos (#16)
export const mockPersonal = [
    { documento: "11111111", nombres: "CARLOS", apellidos: "RAMIREZ", rol: "PARAMEDICO", activo: true, certificacionesVigentes: true },
    { documento: "22222222", nombres: "ANA", apellidos: "GONZALES", rol: "CONDUCTOR", activo: true, certificacionesVigentes: true },
    { documento: "33333333", nombres: "LUIS", apellidos: "MAMANI", rol: "PARAMEDICO", activo: true, certificacionesVigentes: false },
    { documento: "44444444", nombres: "MARIA", apellidos: "FLORES", rol: "CONDUCTOR", activo: false, certificacionesVigentes: true }
];

export const mockCertificaciones = {
    documento: "11111111",
    certificacionesVigentes: true,
    certificaciones: [
        { nombre: "ACLS", fechaVencimiento: "2027-05-01", vigente: true },
        { nombre: "BLS", fechaVencimiento: "2026-12-01", vigente: true },
        { nombre: "PHTLS", fechaVencimiento: "2025-10-01", vigente: true }
    ]
};

// 11.4 Mantenimiento y Activos (#20)
export const mockActivo = {
    codigo: "AMB-001",
    nombre: "AMBULANCIA UCI",
    marca: "FORD",
    modelo: "TRANSIT",
    tipoActivo: "VEHICULO",
    estadoActivo: "OPERATIVO"
};

export const mockFallasPendientes = [
    { codigo: "FAL-001", codigoActivo: "AMB-001", descripcion: "RUIDO EN FRENOS", fechaReporte: "2026-05-05T10:00:00Z", prioridad: "MEDIA", estadoFalla: "PENDIENTE" }
];

// 11.5 Bioseguridad (#23)
export const mockProtocoloBioseguridad = {
    tipoResiduo: "BIOLOGICO",
    procedimiento: "USAR GUANTES DE NITRILO, MASCARILLA N95, BATA IMPERMEABLE Y PROTECTOR FACIAL. LOS RESIDUOS DEBEN SER DEPOSITADOS EN BOLSAS ROJAS.",
    nivelProteccion: 3,
    equipoNecesario: ["GUANTES", "MASCARILLA N95", "PROTECTOR FACIAL", "BATA"]
};

export const mockDesinfeccion = {
    codigoVehiculo: "AMB-001",
    certificado: "DES-2026-001",
    fechaRealizada: "2026-05-04T08:00:00Z",
    estado: "CERTIFICADA",
    vigente: true,
    proximoControl: "2026-05-11T08:00:00Z"
};

// 11.6 Calidad (#22)
export const mockProtocoloCalidad = {
    prioridad: "ROJO",
    tiempoMaximoRespuestaSegundos: 480,
    descripcion: "PACIENTE CRITICO - RESPUESTA INMEDIATA (MÁXIMO 8 MINUTOS)"
};

// 11.7 Logística (#31)
export const mockCamasDisponibles = {
    UCI: [
        { codigo: "UCI-01", tipo: "UCI", disponible: true, ubicacion: "PISO 3 - UCI CENTRAL" },
        { codigo: "UCI-02", tipo: "UCI", disponible: false, ubicacion: "PISO 3 - UCI CENTRAL" },
        { codigo: "UCI-03", tipo: "UCI", disponible: true, ubicacion: "PISO 3 - UCI NORTE" }
    ],
    HOSPITALIZACION: [
        { codigo: "HOSP-01", tipo: "HOSPITALIZACION", disponible: true, ubicacion: "PISO 2 - SALA A" },
        { codigo: "HOSP-02", tipo: "HOSPITALIZACION", disponible: true, ubicacion: "PISO 2 - SALA B" },
        { codigo: "HOSP-03", tipo: "HOSPITALIZACION", disponible: false, ubicacion: "PISO 2 - SALA C" }
    ]
};

// 11.8 Epidemiología (#33)
export const mockAlertasEpidemiologicas = [
    { zona: "ZONA SUR - DISTRITO 4", nivelRiesgo: "ALTO", activa: true, fechaAlerta: "2026-05-04T08:00:00Z" },
    { zona: "ZONA NORTE - DISTRITO 8", nivelRiesgo: "MEDIO", activa: true, fechaAlerta: "2026-05-03T14:30:00Z" },
    { zona: "ZONA CENTRO - MERCADO", nivelRiesgo: "BAJO", activa: false, fechaAlerta: "2026-05-01T10:00:00Z" }
];

// 11.9 Facturación
export const mockFacturaResponse = {
    mensaje: "Factura generada correctamente",
    estado: "PENDIENTE",
    numeroFactura: "FAC-2026-001234",
    montoTotal: 1250.50,
    fechaEmision: new Date().toISOString()
};

// ============================================================
// 12. FUNCIÓN SIMULADA DE RESPUESTAS API CON RETRASO
// ============================================================
export const simulateApiResponse = async (data, delay = 500) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ data });
        }, delay);
    });
};

// ============================================================
// 13. FUNCIÓN PARA OBTENER DATOS POR ROL
// ============================================================
export const getMockDataByRole = (roleId) => {
    const commonData = {
        ambulancias: mockAmbulancias,
        insumos: mockInsumos,
        misiones: mockMisiones,
        alertasCriticas: mockAlertasCriticas
    };

    const roleData = {
        1: { // Despachador
            ...commonData,
            ordenesEmergencia: mockOrdenesMision,
            camasDisponibles: mockCamasDisponibles,
            alertasEpidemiologicas: mockAlertasEpidemiologicas
        },
        2: { // Paramédico
            ...commonData,
            paciente: mockPaciente,
            constantesVitales: mockConstantesVitales,
            protocoloBioseguridad: mockProtocoloBioseguridad,
            stockAmbulancia: mockSituacionActual[0].insumos,
            constanteCritica: mockConstantesVitales[0]
        },
        3: { // Conductor
            ...commonData,
            checklistMantenimiento: { estadoGeneral: "APTO", items: { luces: "OK", frenos: "OK", neumaticos: "OK", sirenas: "OK" } },
            desinfeccion: mockDesinfeccion,
            mantenimientos: [
                { fecha: "2026-04-15", tipo: "PREVENTIVO", descripcion: "CAMBIO DE ACEITE", estado: "COMPLETADO" }
            ]
        },
        4: { // Encargado Flota
            ...commonData,
            situacionActual: mockSituacionActual,
            reposicionesSolicitadas: [
                { id: 1, ambulancia: "AMB-002", insumo: "ADRENALINA", cantidad: 7, estado: "PENDIENTE", fecha: "2026-05-05" }
            ],
            activosMantenimiento: [
                { ambulancia: "AMB-003", falla: "MOTOR", fechaIngreso: "2026-05-03", tiempoEstimado: "5 días", estado: "EN PROCESO" }
            ]
        },
        5: { // Supervisor
            ...commonData,
            kpis: mockKPIs,
            dashboard: mockDashboardKPIs,
            certificacionesPersonal: mockCertificaciones,
            tiemposRespuesta: mockKPIs.kpis
        }
    };

    return roleData[roleId] || commonData;
};

export default {
    mockAmbulancias,
    mockInsumos,
    mockPlantillaInsumos,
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
    simulateApiResponse,
    getMockDataByRole
};