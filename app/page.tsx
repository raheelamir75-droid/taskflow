"use client";
import { useState } from "react";
import {
  Plus, Check, Trash2, LayoutDashboard, ListTodo,
  Users, BarChart3, Bell, Search,
  Flame, Clock, CheckCircle2, Circle, X
} from "lucide-react";

type Priority = "high" | "medium" | "low";
type Status = "todo" | "in-progress" | "done";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  tag: string;
  date: string;
}

const initialTasks: Task[] = [
  { id: 1, title: "Design landing page mockup", description: "Create wireframes and high-fidelity designs for the new homepage", priority: "high", status: "in-progress", tag: "Design", date: "Jun 25" },
  { id: 2, title: "Setup Supabase database", description: "Initialize tables for users, projects, and tasks with proper RLS", priority: "high", status: "todo", tag: "Backend", date: "Jun 26" },
  { id: 3, title: "Build authentication flow", description: "JWT-based login, signup, and password reset using Next.js App Router", priority: "medium", status: "todo", tag: "Auth", date: "Jun 27" },
  { id: 4, title: "API endpoint documentation", description: "Write OpenAPI spec for all REST endpoints", priority: "low", status: "done", tag: "Docs", date: "Jun 22" },
  { id: 5, title: "Integrate payment gateway", description: "Add Stripe subscription plans for Pro users", priority: "medium", status: "in-progress", tag: "Backend", date: "Jun 28" },
  { id: 6, title: "Mobile responsive testing", description: "Test all pages on iOS and Android devices", priority: "low", status: "done", tag: "QA", date: "Jun 21" },
];

const tagColors: Record<string, string> = {
  Design: "#a78bfa", Backend: "#60a5fa", Auth: "#34d399",
  Docs: "#fbbf24", QA: "#f87171", Frontend: "#fb923c",
};

const priorityConfig = {
  high: { color: "#f87171", label: "High", icon: Flame },
  medium: { color: "#fbbf24", label: "Medium", icon: Clock },
  low: { color: "#34d399", label: "Low", icon: CheckCircle2 },
};

const statusConfig = {
  todo: { color: "#7c82a0", label: "To Do" },
  "in-progress": { color: "#6c63ff", label: "In Progress" },
  done: { color: "#34d399", label: "Done" },
};

export default function TaskFlow() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeNav, setActiveNav] = useState("tasks");
  const [filter, setFilter] = useState<Status | "all">("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium" as Priority, tag: "Backend" });

  const filtered = tasks.filter(t => {
    const matchFilter = filter === "all" || t.status === filter;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.tag.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.status === "done").length,
    inProgress: tasks.filter(t => t.status === "in-progress").length,
    high: tasks.filter(t => t.priority === "high" && t.status !== "done").length,
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks([{ id: Date.now(), ...newTask, status: "todo", date: "Jun 30" }, ...tasks]);
    setNewTask({ title: "", description: "", priority: "medium", tag: "Backend" });
    setShowModal(false);
  };

  const deleteTask = (id: number) => setTasks(tasks.filter(t => t.id !== id));

  const toggleStatus = (id: number) => {
    setTasks(tasks.map(t => {
      if (t.id !== id) return t;
      const next: Record<Status, Status> = { todo: "in-progress", "in-progress": "done", done: "todo" };
      return { ...t, status: next[t.status] };
    }));
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Sidebar */}
      <aside style={{ width: 240, background: "var(--surface)", borderRight: "1px solid #ffffff0f", display: "flex", flexDirection: "column", padding: "24px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 32px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #6c63ff, #a78bfa)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Check size={18} color="white" strokeWidth={3} />
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>TaskFlow</span>
        </div>
        {[
          { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
          { id: "tasks", icon: ListTodo, label: "My Tasks" },
          { id: "team", icon: Users, label: "Team" },
          { id: "analytics", icon: BarChart3, label: "Analytics" },
        ].map(({ id, icon: Icon, label }) => (
          <button key={id} onClick={() => setActiveNav(id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", margin: "2px 12px", borderRadius: 8, background: activeNav === id ? "var(--accent)" : "transparent", color: activeNav === id ? "white" : "var(--muted)", border: "none", cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
            <Icon size={17} />{label}
          </button>
        ))}
        <div style={{ marginTop: "auto", padding: "20px", borderTop: "1px solid #ffffff0f" }}>
          <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Progress</div>
          <div style={{ background: "var(--surface2)", borderRadius: 8, height: 6, overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 8, background: "linear-gradient(90deg, #6c63ff, #a78bfa)", width: `${Math.round((stats.done / stats.total) * 100)}%`, transition: "width 0.3s" }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 8 }}>{stats.done}/{stats.total} tasks complete</div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px", borderBottom: "1px solid #ffffff0f", background: "var(--surface)" }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>My Tasks</h1>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <Search size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} style={{ background: "var(--surface2)", border: "1px solid #ffffff0f", borderRadius: 8, padding: "8px 12px 8px 32px", color: "var(--text)", fontSize: 13, outline: "none", width: 200 }} />
            </div>
            <button style={{ background: "var(--surface2)", border: "1px solid #ffffff0f", borderRadius: 8, padding: "8px 10px", cursor: "pointer", color: "var(--muted)" }}><Bell size={17} /></button>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, #6c63ff, #a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "white" }}>A</div>
          </div>
        </header>

        <div style={{ flex: 1, padding: 28, overflowY: "auto" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
            {[
              { label: "Total Tasks", value: stats.total, color: "#6c63ff", sub: "All projects" },
              { label: "In Progress", value: stats.inProgress, color: "#a78bfa", sub: "Active now" },
              { label: "Completed", value: stats.done, color: "#34d399", sub: "This week" },
              { label: "High Priority", value: stats.high, color: "#f87171", sub: "Needs attention" },
            ].map(({ label, value, color, sub }) => (
              <div key={label} style={{ background: "var(--surface)", borderRadius: 12, padding: 20, border: "1px solid #ffffff0a", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: color, opacity: 0.08 }} />
                <div style={{ fontSize: 28, fontWeight: 700, color }}>{value}</div>
                <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{label}</div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{sub}</div>
              </div>
            ))}
          </div>

          {/* Filters + Add */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 8 }}>
              {(["all", "todo", "in-progress", "done"] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500, border: "1px solid", borderColor: filter === f ? "var(--accent)" : "#ffffff15", background: filter === f ? "var(--accent)" : "transparent", color: filter === f ? "white" : "var(--muted)", cursor: "pointer" }}>
                  {f === "all" ? "All" : f === "in-progress" ? "In Progress" : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <button onClick={() => setShowModal(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--accent)", color: "white", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              <Plus size={16} /> Add Task
            </button>
          </div>

          {/* Task List */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>
                <ListTodo size={40} style={{ margin: "0 auto 12px", opacity: 0.4 }} />
                <p>No tasks found</p>
              </div>
            )}
            {filtered.map(task => {
              const PriorityIcon = priorityConfig[task.priority].icon;
              return (
                <div key={task.id} style={{ background: "var(--surface)", borderRadius: 12, padding: "16px 20px", border: "1px solid #ffffff0a", display: "flex", alignItems: "center", gap: 16 }}>
                  <button onClick={() => toggleStatus(task.id)} style={{ width: 24, height: 24, borderRadius: "50%", border: "2px solid", borderColor: statusConfig[task.status].color, background: task.status === "done" ? statusConfig.done.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                    {task.status === "done" && <Check size={12} color="white" strokeWidth={3} />}
                    {task.status === "in-progress" && <Circle size={8} color={statusConfig["in-progress"].color} fill={statusConfig["in-progress"].color} />}
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 14, fontWeight: 500, textDecoration: task.status === "done" ? "line-through" : "none", color: task.status === "done" ? "var(--muted)" : "var(--text)" }}>{task.title}</span>
                      <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: (tagColors[task.tag] || "#6c63ff") + "20", color: tagColors[task.tag] || "#6c63ff" }}>{task.tag}</span>
                    </div>
                    <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{task.description}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <PriorityIcon size={13} color={priorityConfig[task.priority].color} />
                      <span style={{ fontSize: 11, color: priorityConfig[task.priority].color, fontWeight: 500 }}>{priorityConfig[task.priority].label}</span>
                    </div>
                    <span style={{ fontSize: 11, color: "var(--muted)", background: "var(--surface2)", padding: "3px 8px", borderRadius: 6 }}>{task.date}</span>
                    <span style={{ fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 20, background: statusConfig[task.status].color + "20", color: statusConfig[task.status].color }}>{statusConfig[task.status].label}</span>
                    <button onClick={() => deleteTask(task.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", padding: 4 }}><Trash2 size={14} /></button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "#00000080", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}>
          <div style={{ background: "var(--surface)", borderRadius: 16, padding: 28, width: 480, border: "1px solid #ffffff15" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>New Task</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}><X size={18} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input placeholder="Task title" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} style={{ background: "var(--surface2)", border: "1px solid #ffffff15", borderRadius: 8, padding: "10px 14px", color: "var(--text)", fontSize: 14, outline: "none" }} />
              <textarea placeholder="Description (optional)" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} rows={3} style={{ background: "var(--surface2)", border: "1px solid #ffffff15", borderRadius: 8, padding: "10px 14px", color: "var(--text)", fontSize: 13, outline: "none", resize: "none", fontFamily: "inherit" }} />
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>PRIORITY</label>
                  <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value as Priority })} style={{ width: "100%", background: "var(--surface2)", border: "1px solid #ffffff15", borderRadius: 8, padding: "8px 12px", color: "var(--text)", fontSize: 13, outline: "none" }}>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 11, color: "var(--muted)", display: "block", marginBottom: 6 }}>TAG</label>
                  <select value={newTask.tag} onChange={e => setNewTask({ ...newTask, tag: e.target.value })} style={{ width: "100%", background: "var(--surface2)", border: "1px solid #ffffff15", borderRadius: 8, padding: "8px 12px", color: "var(--text)", fontSize: 13, outline: "none" }}>
                    {Object.keys(tagColors).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={addTask} style={{ background: "var(--accent)", color: "white", border: "none", borderRadius: 8, padding: "10px", fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 4 }}>Create Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
