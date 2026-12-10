import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import {
  GlobalStyle,
  Shell,
  Topbar,
  Brand,
  Layout,
  Sidebar,
  Nav,
  NavItem,
  Main,
} from "./styles";
import {
  LayoutDashboard,
  ListTodo,
  Users as UsersIcon,
  BarChart3,
  Settings as SettingsIcon,
} from "lucide-react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import Users from "./pages/Users";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/Settings";
import api from "./services/api";
import supabase from "./services/supabase";

function LayoutShell({ children }) {
  const nav = useNavigate();
  const location = useLocation();
  const links = [
    ["/dashboard", "Dashboard", LayoutDashboard],
    ["/tasks", "Tasks", ListTodo],
    ["/users", "Users", UsersIcon],
    ["/analytics", "Analytics", BarChart3],
    ["/settings", "Settings", SettingsIcon],
  ];

  async function logout() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (err) {
      console.error("Could not sign out:", err);
    } finally {
      localStorage.removeItem("pulseworks_user");
      nav("/login", { replace: true });
    }
  }

  return (
    <Shell>
      <Topbar>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <div>
          Student Workspace
          <button onClick={logout} style={{ marginLeft: 12 }}>
            Logout
          </button>
        </div>
      </Topbar>
      <Layout>
        <Sidebar>
          <Nav>
            {links.map(([path, label, Icon]) => (
              <NavItem
                key={path}
                className={location.pathname === path ? "active" : ""}
                onClick={() => nav(path)}
              >
                <Icon size={18} />
                <span className="label">{label}</span>
              </NavItem>
            ))}
          </Nav>
        </Sidebar>
        <Main>{children}</Main>
      </Layout>
    </Shell>
  );
}

function WorkspacePage({ children }) {
  const nav = useNavigate();
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    api.get("/auth/me")
      .then(({ data }) => localStorage.setItem("pulseworks_user", JSON.stringify(data.user)))
      .catch(() => {
        supabase.auth.signOut();
        nav("/login", { replace: true });
      })
      .finally(() => setChecking(false));
  }, [nav]);
  if (checking) return <div style={{ padding: 32 }}>Checking session...</div>;
  return <LayoutShell>{children}</LayoutShell>;
}

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<WorkspacePage><Dashboard /></WorkspacePage>} />
        <Route path="/tasks" element={<WorkspacePage><Tasks /></WorkspacePage>} />
        <Route path="/tasks/create" element={<WorkspacePage><CreateTask /></WorkspacePage>} />
        <Route path="/users" element={<WorkspacePage><Users /></WorkspacePage>} />
        <Route path="/analytics" element={<WorkspacePage><Analytics /></WorkspacePage>} />
        <Route path="/settings" element={<WorkspacePage><SettingsPage /></WorkspacePage>} />
      </Routes>
    </>
  );
}
