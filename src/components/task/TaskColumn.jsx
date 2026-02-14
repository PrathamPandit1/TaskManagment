import React, { memo, useState } from "react";
import { FaPlus, FaClock, FaSpinner, FaCheckCircle } from "react-icons/fa";
import TaskCard from "./TaskCard";
import { useTasks } from "../../context/TaskContext";

const TaskColumn = memo(function TaskColumn({
  status,
  title,
  tasks,
  onEditTask,
  onDeleteTask,
}) {
  const { moveTask } = useTasks();
  const [isDragOver, setIsDragOver] = useState(false);

  const getStatusIcon = () => {
    switch (status) {
      case "pending":
        return <FaClock />;
      case "in-progress":
        return <FaSpinner className="animate-spin" />;
      case "completed":
        return <FaCheckCircle />;
      default:
        return <FaClock />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "pending":
        return "var(--warning-color)";
      case "in-progress":
        return "var(--primary-color)";
      case "completed":
        return "var(--success-color)";
      default:
        return "var(--text-secondary)";
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) {
      moveTask(taskId, status);
    }
  };

  return (
    <div
      className={`kanban-column ${isDragOver ? "drag-over" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="kanban-column-header">
        <div className="kanban-column-title">
          <span style={{ color: getStatusColor() }}>{getStatusIcon()}</span>
          <span>{title}</span>
        </div>
        <span className="kanban-column-count">{tasks.length}</span>
      </div>

      <div className="kanban-column-content">
        {tasks.length === 0 ? (
          <div className="empty-state" style={{ padding: "2rem 1rem" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
              No tasks here
            </p>
          </div>
        ) : (
          tasks.map((task, index) => (
            <div
              key={task.id}
              style={{
                animationDelay: `${index * 0.05}s`,
                opacity: 0,
                animation: "slideUp 0.3s ease forwards",
              }}
            >
              <TaskCard
                task={task}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
});

export default TaskColumn;
