import { useSelector } from "react-redux";
import LogoutButton from "../LogoutButton";

const AdminDashboard = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="brand">Certificate Hub — Admin</div>
        <div className="top-actions">
          <div className="user-info">{user?.username}</div>
          <LogoutButton />
        </div>
      </header>

      <main className="dashboard-body">
        <h1>Welcome back, {user?.username || 'Admin'}!</h1>
        <p className="muted">Use the sidebar to manage certificates, users, and settings.</p>

        <section className="cards">
          <div className="card">Users: <strong>42</strong></div>
          <div className="card">Certificates: <strong>128</strong></div>
          <div className="card">Pending: <strong>3</strong></div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
