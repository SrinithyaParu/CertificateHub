import { useSelector } from "react-redux";
import LogoutButton from "../LogoutButton";

const UserDashboard = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="brand">Certificate Hub</div>
        <div className="top-actions">
          <div className="user-info">{user?.username}</div>
          <LogoutButton />
        </div>
      </header>

      <main className="dashboard-body">
        <h1>Welcome, {user?.username || 'User'}!</h1>
        <p className="muted">Your issued certificates are listed below.</p>

        <section className="cards">
          <div className="card">My Certificates: <strong>12</strong></div>
          <div className="card">Valid: <strong>11</strong></div>
          <div className="card">Expiring Soon: <strong>1</strong></div>
        </section>
      </main>
    </div>
  );
};

export default UserDashboard;
