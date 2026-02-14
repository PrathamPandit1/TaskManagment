import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("taskflow_tasks", []);
  const [toasts, setToasts] = useState([]);

  // Add a new task
  const addTask = useCallback(
    (task) => {
      const newTask = {
        id: Date.now().toString(),
        ...task,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        subtasks: [],
        progress: 0,
      };
      setTasks((prev) => [newTask, ...prev]);
      showToast("Task created successfully!", "success");
      return newTask;
    },
    [setTasks],
  );

  // Update an existing task
  const updateTask = useCallback(
    (taskId, updates) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId
            ? { ...task, ...updates, updatedAt: new Date().toISOString() }
            : task,
        ),
      );
      showToast("Task updated successfully!", "success");
    },
    [setTasks],
  );

  // Delete a task
  const deleteTask = useCallback(
    (taskId) => {
      setTasks((prev) => prev.filter((task) => task.id !== taskId));
      showToast("Task deleted successfully!", "success");
    },
    [setTasks],
  );

  // Move task to different status
  const moveTask = useCallback(
    (taskId, newStatus) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status: newStatus,
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      );
    },
    [setTasks],
  );

  // Add subtask to a task
  const addSubtask = useCallback(
    (taskId, subtask) => {
      const newSubtask = {
        id: Date.now().toString(),
        text: subtask,
        completed: false,
      };
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId
            ? {
                ...task,
                subtasks: [...task.subtasks, newSubtask],
                progress: calculateProgress([...task.subtasks, newSubtask]),
                updatedAt: new Date().toISOString(),
              }
            : task,
        ),
      );
    },
    [setTasks],
  );

  // Toggle subtask completion
  const toggleSubtask = useCallback(
    (taskId, subtaskId) => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== taskId) return task;
          const updatedSubtasks = task.subtasks.map((st) =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st,
          );
          return {
            ...task,
            subtasks: updatedSubtasks,
            progress: calculateProgress(updatedSubtasks),
            updatedAt: new Date().toISOString(),
          };
        }),
      );
    },
    [setTasks],
  );

  // Delete subtask
  const deleteSubtask = useCallback(
    (taskId, subtaskId) => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== taskId) return task;
          const updatedSubtasks = task.subtasks.filter(
            (st) => st.id !== subtaskId,
          );
          return {
            ...task,
            subtasks: updatedSubtasks,
            progress: calculateProgress(updatedSubtasks),
            updatedAt: new Date().toISOString(),
          };
        }),
      );
    },
    [setTasks],
  );

  // Calculate progress percentage
  const calculateProgress = (subtasks) => {
    if (subtasks.length === 0) return 0;
    const completed = subtasks.filter((st) => st.completed).length;
    return Math.round((completed / subtasks.length) * 100);
  };

  // Show toast notification
  const showToast = useCallback((message, type = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  // Get tasks by status
  const getTasksByStatus = useCallback(
    (status) => {
      return tasks.filter((task) => task.status === status);
    },
    [tasks],
  );

  // Get statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const pending = tasks.filter((t) => t.status === "pending").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const overdue = tasks.filter((t) => {
      if (!t.dueDate || t.status === "completed") return false;
      return new Date(t.dueDate) < new Date();
    }).length;
    const completionRate =
      total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, inProgress, overdue, completionRate };
  }, [tasks]);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(tasks.map((t) => t.category).filter(Boolean));
    return Array.from(cats);
  }, [tasks]);

  const value = {
    tasks,
    toasts,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    getTasksByStatus,
    stats,
    categories,
    showToast,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}
