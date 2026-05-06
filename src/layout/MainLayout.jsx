import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import './Layout.css';

const MainLayout = ({ children, currentRole, setCurrentRole, roles }) => {
  return (
    <div className="app-container">
      <Sidebar currentRole={currentRole} />
      <div className="main-content">
        <Header currentRole={currentRole} setCurrentRole={setCurrentRole} roles={roles} />
        <main className="page-content">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
