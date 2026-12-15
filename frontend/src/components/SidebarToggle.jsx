import { useContext } from "react";
import { FiMenu } from "react-icons/fi";
import SidebarContext from "./SidebarContext";

const SidebarToggle = () => {
  const { isSidebarOpen, toggleSidebar } = useContext(SidebarContext);

  return (
    <button
      type="button"
      className="sidebar-toggle"
      aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
      aria-expanded={isSidebarOpen}
      onClick={toggleSidebar}
    >
      <FiMenu size={22} />
    </button>
  );
};

export default SidebarToggle;
