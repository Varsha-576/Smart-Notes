import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">📑 Smart Note</h2>

      <Link to="/" className="menu-item">🏠 Dashboard</Link>
      <Link to="/notes" className="menu-item">📝 Notes</Link>
      <Link to="/calendar" className="menu-item">🗓 Calendar</Link>
      <Link to="/mood" className="menu-item">😊 Mood Tracker</Link>
      <Link to="/settings" className="menu-item">⚙ Settings</Link>
    </div>
  );
}

export default Sidebar;