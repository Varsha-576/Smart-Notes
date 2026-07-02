function Settings() {
  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h1>⚙️ Settings</h1>

      <label>
        <input type="checkbox" />
        Enable Notifications
      </label>

      <br /><br />

      <label>
        <input type="checkbox" />
        Dark Mode
      </label>

      <br /><br />

      <button>Save Settings</button>
    </div>
  );
}

export default Settings;