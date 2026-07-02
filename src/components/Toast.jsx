function Toast() {
  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        background: "#22C55E",
        color: "white",
        padding: "12px 20px",
        borderRadius: "8px",
        fontWeight: "bold",
      }}
    >
      ✅ Note Added Successfully
    </div>
  );
}

export default Toast;