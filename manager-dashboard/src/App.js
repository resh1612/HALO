import { useEffect, useState } from "react";
import { loginManager, getWorkers, getAlerts } from "./api";
function App() {
  const [token, setToken] = useState("");
  const [workers, setWorkers] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const init = async () => {
      const login = await loginManager();
      setToken(login.token);

      const workersData = await getWorkers(login.token);
      const alertsData = await getAlerts(login.token);

      setWorkers(workersData);
      setAlerts(alertsData);
    };
    init();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>HALO – Manager Dashboard</h1>

      <h2>👷 Workers Status</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Worker ID</th>
            <th>Risk</th>
            <th>Temperature</th>
            <th>Heart Rate</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {workers.map((w) => (
            <tr key={w.worker_id}>
              <td>{w.worker_id}</td>
              <td>{w.risk_level}</td>
              <td>{w.temperature}</td>
              <td>{w.heart_rate}</td>
              <td>{new Date(w.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: 30 }}>🚨 Alerts</h2>
      <ul>
        {alerts.map((a) => (
          <li key={a.id}>
            Worker {a.worker_id} – {a.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;