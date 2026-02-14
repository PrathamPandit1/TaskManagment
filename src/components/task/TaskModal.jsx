import React from "react";
import { FaTimes } from "react-icons/fa";
import TaskForm from "./TaskForm";

function TaskModal({ task, onClose }) {
  const handleSubmit = () => {
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            {task ? "Edit Task" : "Create New Task"}
          </h2>
          <button className="modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <div className="modal-body">
          <TaskForm task={task} onSubmit={handleSubmit} onCancel={onClose} />
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
