function Navbar() {
  return (
    <div className="navbar">
      <input
        type="text"
        placeholder="🔍 Search notes..."
        className="search-box"
      />

      <div className="nav-icons">
        <span>🔔</span>
        <span>🌙</span>
        <span className="profile">👩</span>
      </div>
    </div>
  );
}

export default Navbar;