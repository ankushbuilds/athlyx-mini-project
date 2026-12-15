import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import SidebarToggle from "./SidebarToggle";

const DashboardNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/auth", {
      replace: true
    });
  };

  return createPortal(
    <header className="dashboard-header">
      <SidebarToggle />

      <div className="logo">
        <img
          src="/logo.png"
          alt="Athlyx"
        />

        <span>Athlyx</span>
      </div>

      <div className="header-right">
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FiLogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </header>,
    document.getElementById("navbar-root")
  );
};

export default DashboardNavbar;
