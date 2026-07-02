function StatusCard({ title, value, color }) {
  return (
    <div
      className="card"
      style={{
        borderLeft: `5px solid ${color}`,
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          marginTop: "10px",
          color: color,
          fontSize: "34px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatusCard;