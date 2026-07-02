const KEY = "smart-notes";

export function saveNotes(notes) {
  localStorage.setItem(KEY, JSON.stringify(notes));
}

export function getNotes() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}