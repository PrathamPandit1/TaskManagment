import React, { useState, useMemo } from "react";
import TaskColumn from "./TaskColumn";
import { useTasks } from "../../context/TaskContext";

function KanbanBoard({ showCompletedOnly = false }) {
  const { tasks, deleteTask } = useTasks();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const columns = [
    { status: "pending", title: "Pending" },
    { status: "in-progress", title: "In Progress" },
    { status: "completed", title: "Completed" },
  ];

  const filteredTasks = useMemo(() => {
    let filtered = [...tasks];

    // Filter by completed only
    if (showCompletedOnly) {
      filtered = filtered.filter((t) => t.status === "completed");
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query),
      );
    }

    // Filter by priority
    if (filterPriority !== "all") {
      filtered = filtered.filter((t) => t.priority === filterPriority);
    }

    // Filter by category
    if (filterCategory !== "all") {
      filtered = filtered.filter((t) => t.category === filterCategory);
    }

    // Sort
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "oldest":
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case "due-date":
        filtered.sort((a, b) => {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        });
        break;
      default:
        break;
    }

    return filtered;
  }, [
    tasks,
    searchQuery,
    filterPriority,
    filterCategory,
    sortBy,
    showCompletedOnly,
  ]);

  const getTasksByStatus = (status) => {
    return filteredTasks.filter((task) => task.status === status);
  };

  const handleEditTask = (task) => {
    // This will be handled by the parent component
    console.log("Edit task:", task);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(taskId);
    }
  };

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(tasks.map((t) => t.category).filter(Boolean));
    return Array.from(cats);
  }, [tasks]);

  return (
    <div className="dashboard-grid">
      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-search">
          <input
            type="text"
            className="filter-search-input"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          className="filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="due-date">Due Date</option>
        </select>
      </div>

      {/* Kanban Board */}
      <div className="kanban-board">
        {columns.map((column, index) => (
          <TaskColumn
            key={column.status}
            status={column.status}
            title={column.title}
            tasks={getTasksByStatus(column.status)}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            style={{ animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export default KanbanBoard;
