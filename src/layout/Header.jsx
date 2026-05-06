import React from 'react';
import { Bell, User, ChevronDown, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ currentRole, setCurrentRole, roles }) => {
  const navigate = useNavigate();

  const handleRoleChange = (e) => {
    const roleId = parseInt(e.target.value);
    const selected = roles.find(r => r.id === roleId);
    setCurrentRole(selected);
    navigate(selected.path);
  };

  return (
    <header className="app-header glass">
      <div className="header-left">
        <div className="logo-container">
          <Activity className="logo-icon" size={28} />
          <h1 className="app-title">GDA <span className="subtitle">Gestión de Ambulancias</span></h1>
        </div>
      </div>
      
      <div className="header-right">
        <div className="role-selector">
          <select 
            value={currentRole.id} 
            onChange={handleRoleChange}
            className="role-select"
          >
            {roles.map(role => (
              <option key={role.id} value={role.id}>{role.name}</option>
            ))}
          </select>
        </div>
        
        <div className="header-actions">
          <button className="icon-btn notification-btn">
            <Bell size={20} />
            <span className="badge animate-pulse-red"></span>
          </button>
          
          <div className="user-profile">
            <div className="avatar">
              <User size={20} />
            </div>
            <div className="user-info">
              <span className="user-name">Dr. Orellana</span>
              <span className="user-role">{currentRole.name}</span>
            </div>
            <ChevronDown size={16} className="text-muted" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
