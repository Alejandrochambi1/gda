import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const Footer = () => {
  const [time, setTime] = useState(new Date());
  const [isOnline, setIsOnline] = useState(true); // Simulación de estado de APIs

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="app-footer">
      <div className="footer-left">
        <span className="version">GDA v1.0.0</span>
      </div>
      
      <div className="footer-right">
        <div className="time">
          {time.toLocaleDateString()} {time.toLocaleTimeString()}
        </div>
        <div className={`api-status ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span>{isOnline ? 'APIs Conectadas' : 'Desconectado'}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
