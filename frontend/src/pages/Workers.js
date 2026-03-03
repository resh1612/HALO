import { useEffect, useState } from "react";
import { getWorkers } from "../api/manager.api";
import Layout from "../components/layout/Layout";

const Workers = () => {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const res = await getWorkers();
        setWorkers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchWorkers();
  }, []);

  const getStatusColor = (status) => {
    if (status === "safe") return "green";
    if (status === "warning") return "orange";
    if (status === "danger") return "red";
  };

  return (
    <Layout>
      <h2>Worker Monitoring Dashboard</h2>

      <div style={styles.grid}>
        {workers.map((worker) => (
          <div key={worker.id} style={styles.card}>
            
            <h3>{worker.name}</h3>

            <p>
              Status: 
              <span style={{color:getStatusColor(worker.status),fontWeight:"bold"}}>
                {" "} {worker.status}
              </span>
            </p>

            <p>❤️ Heart Rate: {worker.heartRate} bpm</p>

            <p>🌡 Skin Temp: {worker.skinTemp} °C</p>

            <p>🏃 Activity: {worker.activityLevel}</p>

            <p>🌤 Ambient Temp: {worker.ambientTemp} °C</p>

            <p>💧 Humidity: {worker.humidity}%</p>

          </div>
        ))}
      </div>
    </Layout>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px,1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};

export default Workers;