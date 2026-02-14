import React, { useState, memo } from "react";
import { FaEllipsisH, FaEdit, FaTrash, FaCalendarAlt } from "react-icons/fa";
import { useTasks } from "../../context/TaskContext";
import SubTaskList from "./SubTaskList";

const TaskCard = memo(function TaskCard({ task, onEdit, onDelete }) {
  const [showMenu, setShowMenu] = useState(false);
  const { moveTask } = useTasks();

  const getPriorityClass = (priority) => {
    return `priority-badge priority-${priority}`;
  };

  const getDueDateStatus = () => {
    if (!task.dueDate) return "";
    const now = new Date();
    const due = new Date(task.dueDate);
    const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "overdue";
    if (diffDays <= 2) return "soon";
    return "";
  };

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id);
    e.target.classList.add("dragging");
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove("dragging");
  };

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={{ animationDelay: `${Math.random() * 0.2}s` }}
    >
      <div className="task-card-header">
        <h3 className="task-card-title">{task.title}</h3>
        <div className="dropdown">
          <button
            className="task-card-menu"
            onClick={() => setShowMenu(!showMenu)}
          >
            <FaEllipsisH />
          </button>
          {showMenu && (
            <div className="dropdown-menu">
              <button
                className="dropdown-item"
                onClick={() => {
                  onEdit(task);
                  setShowMenu(false);
                }}
              >
                <FaEdit /> Edit
              </button>
              <button
                className="dropdown-item danger"
                onClick={() => {
                  onDelete(task.id);
                  setShowMenu(false);
                }}
              >
                <FaTrash /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      <div className="task-card-tags">
        <span className={getPriorityClass(task.priority)}>{task.priority}</span>
        {task.category && <span className="category-tag">{task.category}</span>}
      </div>

      <div className="task-card-meta">
        {task.dueDate && (
          <div className={`task-card-due ${getDueDateStatus()}`}>
            <FaCalendarAlt />
            <span>{formatDate(task.dueDate)}</span>
          </div>
        )}
      </div>

      {task.subtasks && task.subtasks.length > 0 && (
        <SubTaskList subtasks={task.subtasks} taskId={task.id} />
      )}

      {task.subtasks && task.subtasks.length > 0 && (
        <div className="task-progress">
          <div className="task-progress-bar">
            <div
              className="task-progress-fill"
              style={{ width: `${task.progress || 0}%` }}
            />
          </div>
          <div className="task-progress-text">
            {task.progress || 0}% complete
          </div>
        </div>
      )}

      <div className="task-quick-actions">
        {task.status !== "pending" && (
          <button
            className="task-quick-action"
            onClick={() => moveTask(task.id, "pending")}
          >
            Pending
          </button>
        )}
        {task.status !== "in-progress" && (
          <button
            className="task-quick-action"
            onClick={() => moveTask(task.id, "in-progress")}
          >
            In Progress
          </button>
        )}
        {task.status !== "completed" && (
          <button
            className="task-quick-action"
            onClick={() => moveTask(task.id, "completed")}
          >
            Complete
          </button>
        )}
      </div>
    </div>
  );
});

export default TaskCard;
