import React, { useState, useEffect } from "react";
import { TaskProvider } from "./context/TaskContext";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./components/dashboard/Dashboard";
import KanbanBoard from "./components/task/KanbanBoard";
import LandingPage from "./components/LandingPage";

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const hasVisited = localStorage.getItem("taskflow_visited");
    if (hasVisited) {
      setShowLanding(false);
    }
  }, []);

  const handleEnterApp = () => {
    localStorage.setItem("taskflow_visited", "true");
    setShowLanding(false);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "light" : "dark",
    );
    localStorage.setItem("taskflow_theme", darkMode ? "light" : "dark");
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("taskflow_theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  if (showLanding) {
    return <LandingPage onEnter={handleEnterApp} />;
  }

  return (
    <div className="app-container">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      <main
        className={`main-content ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}
      >
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          currentView={currentView}
          filterStatus={filterStatus}
          onFilterStatusChange={setFilterStatus}
          filterPriority={filterPriority}
          onFilterPriorityChange={setFilterPriority}
          filterCategory={filterCategory}
          onFilterCategoryChange={setFilterCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <div className="page-content">
          {currentView === "dashboard" && <Dashboard />}
          {currentView === "all-tasks" && <KanbanBoard />}
          {currentView === "completed" && <KanbanBoard showCompletedOnly />}
        </div>
      </main>
    </div>
  );
}

export default App;
