import React from 'react';
import { Ruler, Scale, Thermometer, Droplets, History } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { name: 'Length', icon: Ruler },
    { name: 'Weight', icon: Scale },
    { name: 'Temperature', icon: Thermometer },
    { name: 'Volume', icon: Droplets },
    { name: 'History', icon: History },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1>Quantity Measurement App</h1>
        <hr />
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
            >
              <Icon className="icon" size={20} />
              {item.name}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;