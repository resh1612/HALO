import { useEffect, useState } from "react";
import { getWorkers } from "../api/manager.api";
import Layout from "../components/layout/Layout";
import StatusBadge from "../components/common/StatusBadge";

const Workers = () => {
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getWorkers();
      setWorkers(res.data);
     
    };
    fetch();
  }, []);

  return (
    <Layout>
      <h2>Workers</h2>
      {workers.map((worker) => (
        <div key={worker.id}>
          {worker.name} - <StatusBadge status={worker.status} />
        </div>
      ))}
    </Layout>
  );
};

export default Workers;