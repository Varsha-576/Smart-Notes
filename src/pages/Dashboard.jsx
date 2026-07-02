import StatusCard from "../components/StatusCard";
import NoteCard from "../components/NoteCard";
import AddNoteModel from "../components/AddNoteModel";
import WeeklyProgress from "../components/WeeklyProgress";
import Filter from "../components/Filter";
import Toast from "../components/Toast";
import { getNotes } from "../utils/localStorage";

function Dashboard() {
  const notes = getNotes();

  return (
    <div className="dashboard">
      <h1>Good Morning👋</h1>
      <p>Let's make today productive.</p>

      <div className="status-container">
        <StatusCard
          title="Total Notes"
          value={notes.length}
          color="#38BDF8"
        />

        <StatusCard
          title="Completed"
          value="18"
          color="4ADE80"
        />

        <StatusCard
          title="Pending"
          value="6"
          color="#F59E0B"
        />

        <StatusCard
          title="Mood"
          value="😊"
          color="#EC4899"
        />
      </div>

      <div className="dashboard-grid">

        <div>
          {notes.length === 0 ? (
            <div className="card">
              <h2>No Notes Yet</h2>
              <p>Create your first note.</p>
            </div>
          ) : (
            notes.map((note) => (
              <NoteCard
                key={note.id}
                title={note.title}
                content={note.content}
                category={note.category}
                mood={note.mood}
              />
            ))
          )}
        </div>

        <div className="right-panel">
          <AddNoteModel/>
          <WeeklyProgress/>
        </div>

      </div>

      <br />

      <Filter />

      <Toast />
    </div>
  );
}

export default Dashboard;