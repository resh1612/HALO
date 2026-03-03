import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>HALO</h2>

      <nav style={styles.nav}>
        <Link style={styles.link} to="/dashboard">📊 Dashboard</Link>
        <Link style={styles.link} to="/workers">👷 Workers</Link>
        <Link style={styles.link} to="/alerts">🚨 Alerts</Link>
      </nav>

      <button style={styles.logout}>Logout</button>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "240px",
    height: "100vh",
    background: "#1E293B",
    color: "white",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "fixed",
    left: 0,
    top: 0,
  },

  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "40px",
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    padding: "10px",
    borderRadius: "8px",
    transition: "0.3s",
  },

  logout: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Sidebar;