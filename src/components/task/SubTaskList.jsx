import React, { memo } from "react";
import { FaCheck, FaPlus, FaTrash } from "react-icons/fa";
import { useTasks } from "../../context/TaskContext";

const SubTaskList = memo(function SubTaskList({ subtasks, taskId }) {
  const { toggleSubtask, deleteSubtask, addSubtask } = useTasks();
  const [showInput, setShowInput] = React.useState(false);
  const [newSubtask, setNewSubtask] = React.useState("");

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (newSubtask.trim()) {
      addSubtask(taskId, newSubtask.trim());
      setNewSubtask("");
      setShowInput(false);
    }
  };

  const completedCount = subtasks.filter((st) => st.completed).length;

  return (
    <div className="subtasks-container">
      <div className="subtasks-header">
        <span className="subtasks-title">Subtasks</span>
        <span className="subtasks-count">
          {completedCount}/{subtasks.length}
        </span>
      </div>

      {subtasks.map((subtask) => (
        <div key={subtask.id} className="subtask-item">
          <div
            className={`subtask-checkbox ${subtask.completed ? "checked" : ""}`}
            onClick={() => toggleSubtask(taskId, subtask.id)}
          >
            {subtask.completed && <FaCheck style={{ fontSize: "10px" }} />}
          </div>
          <span
            className={`subtask-text ${subtask.completed ? "completed" : ""}`}
          >
            {subtask.text}
          </span>
          <button
            className="btn btn-ghost"
            style={{ padding: "4px", minWidth: "auto" }}
            onClick={() => deleteSubtask(taskId, subtask.id)}
          >
            <FaTrash style={{ fontSize: "12px" }} />
          </button>
        </div>
      ))}

      {showInput ? (
        <form onSubmit={handleAddSubtask} style={{ marginTop: "8px" }}>
          <input
            type="text"
            className="form-input"
            placeholder="Enter subtask..."
            value={newSubtask}
            onChange={(e) => setNewSubtask(e.target.value)}
            autoFocus
            style={{ fontSize: "0.85rem", padding: "8px 12px" }}
            onBlur={() => !newSubtask && setShowInput(false)}
          />
        </form>
      ) : (
        <button className="subtask-add" onClick={() => setShowInput(true)}>
          <FaPlus /> Add subtask
        </button>
      )}
    </div>
  );
});

export default SubTaskList;
