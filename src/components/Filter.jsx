function Filter() {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        margin: "20px 0",
      }}
    >
      <button>All</button>
      <button>Completed</button>
      <button>Pending</button>
      <button>Important</button>
    </div>
  );
}

export default Filter;