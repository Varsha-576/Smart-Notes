function NoteCard({ title, content, category, mood }) {
  return (
    <div
      style={{
        background: "#1E293B",
        color: "white",
        padding: "15px",
        borderRadius: "10px",
        marginTop: "15px",
      }}
    >
      <h3>{title}</h3>

      <p>{content}</p>

      <p>
        <strong>Category:</strong> {category}
      </p>

      <p>
        <strong>Mood:</strong> {mood}
      </p>
    </div>
  );
}

export default NoteCard;