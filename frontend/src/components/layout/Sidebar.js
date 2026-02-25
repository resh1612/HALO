import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ width: "200px", background: "#eee", padding: "20px" }}>
      <h3>HALO</h3>
      <Link to="/dashboard">Dashboard</Link>
      <br />
      <Link to="/workers">Workers</Link>
      <br />
      <Link to="/alerts">Alerts</Link>
    </div>
  );
};

export default Sidebar;