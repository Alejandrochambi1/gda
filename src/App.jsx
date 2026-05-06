import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import DespachadorView from './pages/DespachadorView';
import ParamedicoView from './pages/ParamedicoView';
import ConductorView from './pages/ConductorView';
import FlotaView from './pages/FlotaView';
import SupervisorView from './pages/SupervisorView';

// Roles disponibles
const ROLES = [
  { id: 1, name: 'Despachador Médico', path: '/despachador' },
  { id: 2, name: 'Paramédico', path: '/paramedico' },
  { id: 3, name: 'Conductor', path: '/conductor' },
  { id: 4, name: 'Encargado de Flota', path: '/flota' },
  { id: 5, name: 'Jefe GDA / Supervisor', path: '/supervisor' }
];

function App() {
  const [currentRole, setCurrentRole] = useState(ROLES[0]);

  return (
    <BrowserRouter>
      <MainLayout currentRole={currentRole} setCurrentRole={setCurrentRole} roles={ROLES}>
        <Routes>
          <Route path="/" element={<Navigate to={currentRole.path} replace />} />
          <Route path="/despachador/*" element={<DespachadorView />} />
          <Route path="/paramedico/*" element={<ParamedicoView />} />
          <Route path="/conductor/*" element={<ConductorView />} />
          <Route path="/flota/*" element={<FlotaView />} />
          <Route path="/supervisor/*" element={<SupervisorView />} />
          <Route path="*" element={<Navigate to={currentRole.path} replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
