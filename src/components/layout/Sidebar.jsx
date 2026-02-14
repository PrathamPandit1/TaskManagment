import React from "react";
import {
  FaHome,
  FaTasks,
  FaCheckCircle,
  FaCog,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaProjectDiagram,
} from "react-icons/fa";

function Sidebar({
  collapsed,
  onToggle,
  darkMode,
  onToggleDarkMode,
  currentView,
  onViewChange,
}) {
  const navItems = [
    { id: "dashboard", icon: FaHome, label: "Dashboard" },
    { id: "all-tasks", icon: FaTasks, label: "All Tasks" },
    { id: "completed", icon: FaCheckCircle, label: "Completed" },
    { id: "settings", icon: FaCog, label: "Settings" },
  ];

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <FaProjectDiagram />
          </div>
          {!collapsed && <span>TaskFlow</span>}
        </div>
        <button className="sidebar-toggle" onClick={onToggle}>
          {collapsed ? <FaBars /> : <FaTimes />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                className={`sidebar-nav-item ${currentView === item.id ? "active" : ""}`}
                onClick={() => onViewChange(item.id)}
              >
                <span className="sidebar-nav-icon">
                  <item.icon />
                </span>
                {!collapsed && (
                  <span className="sidebar-nav-text">{item.label}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="theme-toggle">
          <span className="theme-toggle-label">
            {!collapsed && (darkMode ? <FaMoon /> : <FaSun />)}
          </span>
          <div
            className={`theme-toggle-switch ${darkMode ? "active" : ""}`}
            onClick={onToggleDarkMode}
          ></div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
