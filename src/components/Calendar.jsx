import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";

function CalendarPage() {
  const [date, setDate] = useState(new Date());

  const events = [
    { date: "2026-07-01", title: "Project Review" },
    { date: "2026-07-02", title: "React Assignment" },
    { date: "2026-07-03", title: "Presentation" },
  ];

  return (

<div className="card">
  <p>🕘 9:00 AM - Team Meeting</p>
  <p>💻 11:00 AM - React Project</p>
  <p>📚 2:00 PM - Study Time</p>
  <p>🎯 5:00 PM - Assignment Submission</p>
</div>
    
  );
}

export default CalendarPage;