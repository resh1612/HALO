const StatusBadge = ({ status }) => {
  return (
    <span style={{ color: status === "ALERT" ? "red" : "green" }}>
      {status}
    </span>
  );
};

export default StatusBadge;