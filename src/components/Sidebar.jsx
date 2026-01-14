import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkStyle = ({ isActive }) =>isActive ? "text-yellow-400 font-semibold" : "text-white";

  return (
    <aside className="w-64 bg-gray-800 p-5">
      <h2 className="text-white text-xl font-bold mb-6">
        Dashboard
      </h2>

      <nav className="flex flex-col gap-4">
        <NavLink to="/dashboard" end className={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/dashboard/profile" className={linkStyle}>
          Profile
        </NavLink>

        <NavLink to="/dashboard/settings" className={linkStyle}>
          Settings
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
