import React, { useState } from "react";
import {
  FaSearch,
  FaPlus,
  FaBell,
  FaUser,
  FaChevronDown,
} from "react-icons/fa";
import TaskModal from "../task/TaskModal";

function Navbar({
  searchQuery,
  onSearchChange,
  currentView,
  filterStatus,
  onFilterStatusChange,
  filterPriority,
  onFilterPriorityChange,
  filterCategory,
  onFilterCategoryChange,
  sortBy,
  onSortChange,
}) {
  const [showModal, setShowModal] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleAddTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const getPageTitle = () => {
    switch (currentView) {
      case "dashboard":
        return "Dashboard";
      case "all-tasks":
        return "All Tasks";
      case "completed":
        return "Completed Tasks";
      case "settings":
        return "Settings";
      default:
        return "TaskFlow Pro";
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <h1 style={{ fontSize: "1.5rem", fontWeight: "600" }}>
            {getPageTitle()}
          </h1>

          {currentView !== "dashboard" && currentView !== "settings" && (
            <div
              className="filter-bar"
              style={{
                marginLeft: "2rem",
                padding: "0.5rem",
                background: "transparent",
                border: "none",
              }}
            >
              <div className="filter-search">
                <input
                  type="text"
                  className="filter-search-input"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                />
              </div>

              <select
                className="filter-select"
                value={filterStatus}
                onChange={(e) => onFilterStatusChange(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <select
                className="filter-select"
                value={filterPriority}
                onChange={(e) => onFilterPriorityChange(e.target.value)}
              >
                <option value="all">All Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <select
                className="filter-select"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="due-date">Due Date</option>
              </select>
            </div>
          )}
        </div>

        <div className="navbar-right">
          <span className="navbar-date">{currentDate}</span>

          <button className="navbar-btn" onClick={handleAddTask}>
            <FaPlus />
            <span>Add Task</span>
          </button>

          <button className="navbar-icon-btn">
            <FaBell />
            <span className="badge"></span>
          </button>

          <div
            className="navbar-profile"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="navbar-profile-avatar">
              <FaUser />
            </div>
            <span className="navbar-profile-name">User</span>
            <FaChevronDown style={{ fontSize: "0.75rem" }} />
          </div>
        </div>
      </nav>

      {showModal && (
        <TaskModal task={editingTask} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export default Navbar;
