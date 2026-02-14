import React from "react";
import StatsCard from "./StatsCard";
import ProgressBar from "./ProgressBar";
import KanbanBoard from "../task/KanbanBoard";
import { useTasks } from "../../context/TaskContext";
import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

function Dashboard() {
  const { stats, tasks } = useTasks();

  // Get recent tasks
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Get upcoming due tasks
  const upcomingTasks = tasks
    .filter((t) => t.dueDate && t.status !== "completed")
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 5);

  return (
    <div className="dashboard-grid">
      {/* Stats Grid */}
      <div className="stats-grid">
        <StatsCard
          title="Total Tasks"
          value={stats.total}
          icon={FaTasks}
          color="var(--primary-color)"
          delay={0}
        />
        <StatsCard
          title="Completed"
          value={stats.completed}
          icon={FaCheckCircle}
          color="var(--success-color)"
          delay={100}
        />
        <StatsCard
          title="Pending"
          value={stats.pending}
          icon={FaClock}
          color="var(--warning-color)"
          delay={200}
        />
        <StatsCard
          title="Overdue"
          value={stats.overdue}
          icon={FaExclamationTriangle}
          color="var(--danger-color)"
          delay={300}
        />
      </div>

      {/* Progress Overview */}
      <div
        style={{
          background: "var(--bg-card)",
          borderRadius: "var(--radius-xl)",
          padding: "var(--spacing-xl)",
          border: "1px solid var(--border-color)",
          animation: "slideUp 0.5s ease forwards",
          animationDelay: "400ms",
          opacity: 0,
        }}
      >
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: "600",
            marginBottom: "var(--spacing-lg)",
            color: "var(--text-primary)",
          }}
        >
          Overall Progress
        </h3>
        <div style={{ marginBottom: "var(--spacing-md)" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "var(--spacing-sm)",
            }}
          >
            <span
              style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}
            >
              Completion Rate
            </span>
            <span style={{ color: "var(--text-primary)", fontWeight: "600" }}>
              {stats.completionRate}%
            </span>
          </div>
          <ProgressBar
            value={stats.completionRate}
            color="var(--success-color)"
            delay={500}
          />
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--spacing-lg)",
            marginTop: "var(--spacing-xl)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                color: "var(--warning-color)",
              }}
            >
              {stats.pending}
            </div>
            <div
              style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}
            >
              Pending
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                color: "var(--primary-color)",
              }}
            >
              {stats.inProgress}
            </div>
            <div
              style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}
            >
              In Progress
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: "1.5rem",
                fontWeight: "700",
                color: "var(--success-color)",
              }}
            >
              {stats.completed}
            </div>
            <div
              style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}
            >
              Completed
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Preview */}
      <div>
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: "600",
            marginBottom: "var(--spacing-lg)",
            color: "var(--text-primary)",
          }}
        >
          Task Overview
        </h3>
        <KanbanBoard />
      </div>
    </div>
  );
}

export default Dashboard;
