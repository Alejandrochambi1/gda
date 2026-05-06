import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Map, ClipboardList, Bed, AlertTriangle,
  Activity, Wrench, Droplet, Fuel, MessageSquare,
  Truck, Package, FileText, BarChart2, Users, Shield, Clock
} from 'lucide-react';

const Sidebar = ({ currentRole }) => {
  const menus = {
    1: [ // Despachador
      { path: '/despachador', icon: <Map size={20} />, label: 'Mapa y Validaciones' },
      { path: '/despachador/ordenes', icon: <ClipboardList size={20} />, label: 'Órdenes Activas' },
      { path: '/despachador/camas', icon: <Bed size={20} />, label: 'Camas Disponibles' },
      { path: '/despachador/alertas', icon: <AlertTriangle size={20} />, label: 'Epidemiología' },
      { path: '/despachador/historial', icon: <FileText size={20} />, label: 'Historial Misiones' }
    ],
    2: [ // Paramédico
      { path: '/paramedico', icon: <Activity size={20} />, label: 'Misión Actual' },
      { path: '/paramedico/historial', icon: <BarChart2 size={20} />, label: 'Historial Constantes' },
      { path: '/paramedico/insumos', icon: <Package size={20} />, label: 'Consumo Insumos' },
      { path: '/paramedico/bioseguridad', icon: <Shield size={20} />, label: 'Bioseguridad' }
    ],
    3: [ // Conductor
      { path: '/conductor', icon: <ClipboardList size={20} />, label: 'Checklist Diario' },
      { path: '/conductor/mantenimiento', icon: <Wrench size={20} />, label: 'Mantenimiento' },
      { path: '/conductor/combustible', icon: <Fuel size={20} />, label: 'Combustible' },
      { path: '/conductor/desinfeccion', icon: <Droplet size={20} />, label: 'Desinfección' },
      { path: '/conductor/notificaciones', icon: <MessageSquare size={20} />, label: 'Notificaciones' }
    ],
    4: [ // Encargado Flota
      { path: '/flota', icon: <Truck size={20} />, label: 'Situación Ambulancias' },
      { path: '/flota/asignacion', icon: <Package size={20} />, label: 'Asignar Insumos' },
      { path: '/flota/reposicion', icon: <ClipboardList size={20} />, label: 'Reposiciones' },
      { path: '/flota/mantenimiento', icon: <Wrench size={20} />, label: 'Activos en Taller' },
      { path: '/flota/alertas', icon: <AlertTriangle size={20} />, label: 'Alertas Insumos' }
    ],
    5: [ // Supervisor
      { path: '/supervisor', icon: <BarChart2 size={20} />, label: 'Dashboard KPIs' },
      { path: '/supervisor/graficos', icon: <BarChart2 size={20} />, label: 'Misiones Prioridad' },
      { path: '/supervisor/alertas', icon: <AlertTriangle size={20} />, label: 'Alertas Críticas' },
      { path: '/supervisor/tiempos', icon: <Clock size={20} />, label: 'Tiempos Respuesta' },
      { path: '/supervisor/personal', icon: <Users size={20} />, label: 'Personal (RRHH)' },
      { path: '/supervisor/exportar', icon: <FileText size={20} />, label: 'Reportes' }
    ]
  };

  const currentMenu = menus[currentRole.id] || [];

  return (
    <aside className="app-sidebar glass">
      <div className="sidebar-menu">
        <div className="menu-group">
          <span className="menu-group-title">MENÚ PRINCIPAL</span>
          <nav>
            {currentMenu.map((item, idx) => (
              <NavLink
                key={idx}
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                end={item.path.split('/').length === 2}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;