export function validateNote(title, content) {
  if (title.trim() === "" || content.trim() === "") {
    return "Please fill all fields.";
  }

  if (title.length < 3) {
    return "Title must be at least 3 characters.";
  }

  if (content.length < 10) {
    return "Content must be at least 10 characters.";
  }

  return "";
}