import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { logout } = useAuth();

  return (
    <div style={{ background: "#ccc", padding: "10px" }}>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;