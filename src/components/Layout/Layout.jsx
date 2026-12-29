import React, { useContext } from 'react';
import { FinanceContext } from '../../context/FinanceContext';
import { Home, List, PieChart, CalendarClock, Wallet, Landmark, ShoppingCart, Hammer, Settings } from 'lucide-react';
import './Layout.css';

export const CurrencyToggle = () => {
  const { appSettings, updateAppSettings } = useContext(FinanceContext);
  const isBs = appSettings?.displayCurrency === 'VES';

  const toggleCurrency = () => {
    updateAppSettings({ displayCurrency: isBs ? 'USD' : 'VES' });
  };

  return (
    <button
      onClick={toggleCurrency}
      className="currency-toggle-pill"
      title="Cambiar moneda de visualización (USD / Bs.)"
    >
      <span className="currency-dot" />
      <span>Moneda: <strong>{isBs ? 'Bs.' : 'USD'}</strong></span>
    </button>
  );
};

export const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src="/suma-isotipo.png" alt="SUMA+" className="sidebar-brand-logo" />
        <div className="sidebar-brand-text">
          <div className="sidebar-brand-title">
            SUMA<span className="sidebar-brand-plus">+</span>
          </div>
          <div className="sidebar-brand-sub">Unión Contable Global</div>
          <span className="sidebar-brand-pill">Control Financiero</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        <button 
          className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <Home size={20} />
          <span>Resumen</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <List size={20} />
          <span>Historial</span>
        </button>
        
        <div className="sidebar-divider" />
        
        <button 
          className={`nav-item ${activeTab === 'cajas' ? 'active' : ''}`}
          onClick={() => setActiveTab('cajas')}
        >
          <Wallet size={18} />
          <span>Cajas y Cuentas</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'expenses' ? 'active' : ''}`}
          onClick={() => setActiveTab('expenses')}
        >
          <CalendarClock size={18} />
          <span>Gastos y Deudas</span>
        </button>
        
        <button 
          className={`nav-item ${activeTab === 'budgets' ? 'active' : ''}`}
          onClick={() => setActiveTab('budgets')}
        >
          <PieChart size={18} />
          <span>Presupuestos</span>
        </button>

        <button 
          className={`nav-item ${activeTab === 'savings' ? 'active' : ''}`}
          onClick={() => setActiveTab('savings')}
        >
          <Landmark size={18} />
          <span>Ahorros</span>
        </button>
        
        <div className="sidebar-divider" />
        
        <button 
          className={`nav-item ${activeTab === 'groceries' ? 'active' : ''}`}
          onClick={() => setActiveTab('groceries')}
        >
          <ShoppingCart size={20} />
          <span>Mercado</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          <Hammer size={20} />
          <span>Proyectos</span>
        </button>
        <button 
          className={`nav-item ${activeTab === 'config' ? 'active' : ''}`}
          onClick={() => setActiveTab('config')}
          style={{ marginTop: 'auto' }}
        >
          <Settings size={20} />
          <span>Configuración</span>
        </button>
      </nav>
    </aside>
  );
};

export const BottomNav = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="bottom-nav">
      <button 
        className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
        onClick={() => setActiveTab('dashboard')}
      >
        <Home size={24} />
        <span>Inicio</span>
      </button>
      <button 
        className={`nav-item ${activeTab === 'expenses' ? 'active' : ''}`}
        onClick={() => setActiveTab('expenses')}
      >
        <CalendarClock size={24} />
        <span>Gastos</span>
      </button>
      <button 
        className={`nav-item ${activeTab === 'cajas' ? 'active' : ''}`}
        onClick={() => setActiveTab('cajas')}
      >
        <Wallet size={24} />
        <span>Cajas</span>
      </button>
      <button 
        className={`nav-item ${activeTab === 'groceries' ? 'active' : ''}`}
        onClick={() => setActiveTab('groceries')}
      >
        <ShoppingCart size={24} />
        <span>Mercado</span>
      </button>
      <button 
        className={`nav-item ${activeTab === 'config' ? 'active' : ''}`}
        onClick={() => setActiveTab('config')}
      >
        <Settings size={24} />
        <span>Config.</span>
      </button>
    </nav>
  );
};
