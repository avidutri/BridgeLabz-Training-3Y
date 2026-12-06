import { useState } from "react";
import StudentDetails from "./components/StudentDetails.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import { addStudent, deleteStudent, getStudents, updateStudent } from "./services/studentService.js";

export default function App() {
  const [students, setStudents] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mode, setMode] = useState("list");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLoadStudents() {
    setLoading(true);
    setError("");

    try {
      const records = await getStudents();
      setStudents(records);
      setIsLoaded(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  function handleAdd() {
    setSelectedStudent(null);
    setMode("form");
  }

  function handleEdit(student) {
    setSelectedStudent(student);
    setMode("form");
  }

  async function handleSave(studentData) {
    setLoading(true);
    setError("");

    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        window.alert("Student updated successfully. Load students to refresh the list.");
      } else {
        await addStudent({ ...studentData, id: `ST-${Date.now()}` });
        window.alert("Student added successfully. Load students to refresh the list.");
      }

      setMode("list");
      setSelectedStudent(null);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}'s result? This cannot be undone.`)) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      await deleteStudent(student.id);
      window.alert("Student deleted successfully. Load students to refresh the list.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="./" aria-label="Campus Desk home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>campus<span className="brand-light">desk</span></span>
        </a>
        <p className="nav-label">WORKSPACE</p>
        <nav aria-label="Main navigation">
          <a className="nav-item active" href="#students" aria-current="page"><span className="nav-icon" aria-hidden="true">▦</span> Students</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-icon" aria-hidden="true">✦</span>
            <strong>Stay on top of results</strong>
            <p>Keep student records up to date with a few clicks.</p>
          </div>
          <div className="profile">
            <span className="profile-avatar">AD</span>
            <span><strong>Administrator</strong><small>School workspace</small></span>
            <span className="profile-menu" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="students">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span aria-hidden="true">/</span><strong>{mode === "list" ? "Students" : mode === "form" ? (selectedStudent ? "Edit student" : "Add student") : "Student details"}</strong></div>
          <div className="topbar-right"><span className="connection-indicator" /> JSON Server <span className="topbar-divider" /><span className="today-label">Academic records</span></div>
        </header>
        <div className="page-content">
          {error && <div className="error-banner" role="alert"><span>{error}</span><button type="button" onClick={() => setError("")} aria-label="Dismiss error">×</button></div>}
          {mode === "list" && (
            <StudentList
              students={students}
              loaded={isLoaded}
              loading={loading}
              onLoad={handleLoadStudents}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={(student) => { setSelectedStudent(student); setMode("details"); }}
            />
          )}
          {mode === "form" && (
            <StudentForm
              key={selectedStudent ? selectedStudent.id : "new"}
              student={selectedStudent}
              onSubmit={handleSave}
              onCancel={() => { setMode("list"); setSelectedStudent(null); setError(""); }}
              busy={loading}
            />
          )}
          {mode === "details" && selectedStudent && (
            <StudentDetails
              student={selectedStudent}
              onBack={() => { setMode("list"); setSelectedStudent(null); }}
              onEdit={() => handleEdit(selectedStudent)}
            />
          )}
          <footer className="page-footer"><span>Campus Desk <span aria-hidden="true">·</span> Student Results</span><span>Made for better learning outcomes</span></footer>
        </div>
      </main>
    </div>
  );
}
