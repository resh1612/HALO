import { useEffect, useState } from "react";
import { getWorkers } from "../api/manager.api";
import Layout from "../components/layout/Layout";

const Dashboard = () => {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const data = await getWorkers();
      setWorkers(data);
    };
    fetch();
  }, []);

  return (
    <Layout>
      <h2>Dashboard</h2>
      <h3>Total Workers: {workers.length}</h3>
    </Layout>
  );
};

export default Dashboard;