import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/login");
  };

  useEffect(() => {
    const updateAuth = () => setToken(localStorage.getItem("token"));
    window.addEventListener("storage", updateAuth);  // listens to changes in other tabs
    window.addEventListener("authChanged", updateAuth); // listens to manual dispatch from login

    return () => {
      window.removeEventListener("storage", updateAuth);
      window.removeEventListener("authChanged", updateAuth);
    };
  }, []);

  return (
    <header className="app-navbar">
      <div className="brand">Inventory Panel</div>
      <div className="navlinks">
        {!token ? (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        ) : (
          <>
            <Link to="/products" className="nav-link">Products</Link>
            <button onClick={handleLogout} className="btn btn-danger btn-small">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
