function WeeklyProgress() {
  return (
    <div
      style={{
        background: "#1E293B",
        color: "white",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px",
      }}
    >
      <h2>📈 Weekly Progress</h2>

      <p>Completed: 75%</p>

      <div
        style={{
          width: "100%",
          height: "12px",
          background: "#334155",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "75%",
            height: "100%",
            background: "#22C55E",
          }}
        ></div>
      </div>
    </div>
  );
}

export default WeeklyProgress;