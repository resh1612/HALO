import { useAuth } from "../../context/Authcontext";
const Navbar = () => {
  const { logout } = useAuth();

  return (
    <button onClick={logout}>
      Logout
    </button>
  );
};

export default Navbar;