import { useEffect, useState } from "react";
import { getAlerts } from "../api/alert.api";
import Layout from "../components/layout/Layout";

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getAlerts();
      setAlerts(res.data);
    };
    fetch();
  }, []);

  return (
    <Layout>
      <h2>Alerts</h2>

      {alerts.map((alert) => (
        <div key={alert.id}>
          {alert.worker_name} - {alert.type}
        </div>
      ))}
      
    </Layout>
  );
};

export default Alerts;