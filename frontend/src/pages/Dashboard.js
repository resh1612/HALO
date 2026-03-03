import { useEffect, useState } from "react";
import { getWorkers } from "../api/manager.api";
import Layout from "../components/layout/Layout";

const Dashboard = () => {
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

  // calculations
  const totalWorkers = workers.length;

  const avgHeartRate =
    workers.length > 0
      ? Math.round(
          workers.reduce((sum, w) => sum + (w.heartRate || 0), 0) / workers.length
        )
      : 0;

  const avgSkinTemp =
    workers.length > 0
      ? (
          workers.reduce((sum, w) => sum + (w.skinTemp || 0), 0) / workers.length
        ).toFixed(1)
      : 0;

  const dangerWorkers = workers.filter((w) => w.status === "danger").length;

  return (
    <Layout>
      <h2 style={styles.title}>Manager Dashboard</h2>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Workers</h3>
          <p style={styles.value}>{totalWorkers}</p>
        </div>

        <div style={styles.card}>
          <h3>Average Heart Rate</h3>
          <p style={styles.value}>{avgHeartRate} bpm</p>
        </div>

        <div style={styles.card}>
          <h3>Average Skin Temp</h3>
          <p style={styles.value}>{avgSkinTemp} °C</p>
        </div>

        <div style={{ ...styles.card, background: "#ffe5e5" }}>
          <h3>⚠ Workers in Danger</h3>
          <p style={{ ...styles.value, color: "red" }}>{dangerWorkers}</p>
        </div>
      </div>
    </Layout>
  );
};

const styles = {
  title: {
    marginBottom: "25px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  value: {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "10px",
  },
};

export default Dashboard;