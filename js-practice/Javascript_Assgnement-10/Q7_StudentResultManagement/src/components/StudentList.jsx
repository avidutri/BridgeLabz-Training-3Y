import { useState } from "react";

function initials(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export default function StudentList({ students, loaded, loading, onLoad, onAdd, onEdit, onDelete, onView }) {
  const [search, setSearch] = useState("");
  const visibleStudents = students.filter((student) =>
    `${student.name} ${student.section} ${student.grade}`.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">ACADEMIC OVERVIEW</p>
          <h2>Student results</h2>
          <p className="welcome-copy">Keep track of student performance, all in one place.</p>
        </div>
        <button className="button button-primary add-button" type="button" onClick={onAdd}>
          <span aria-hidden="true">+</span> Add student
        </button>
      </section>

      <section className="summary-grid" aria-label="Student summary">
        <article className="summary-card">
          <span className="summary-icon students-icon" aria-hidden="true">♧</span>
          <div><p>Total students</p><strong>{loaded ? students.length : "—"}</strong></div>
          <span className="summary-note">{loaded ? "In your records" : "Load records to view"}</span>
        </article>
        <article className="summary-card">
          <span className="summary-icon results-icon" aria-hidden="true">↗</span>
          <div><p>Class average</p><strong>{loaded && students.length ? `${(students.reduce((total, student) => total + Number(student.marks), 0) / students.length).toFixed(1)}%` : "—"}</strong></div>
          <span className="summary-note">Across all students</span>
        </article>
        <article className="summary-card">
          <span className="summary-icon pass-icon" aria-hidden="true">✓</span>
          <div><p>Passing students</p><strong>{loaded ? students.filter((student) => Number(student.marks) >= 40).length : "—"}</strong></div>
          <span className="summary-note">40 marks and above</span>
        </article>
      </section>

      <section className="panel list-panel" aria-labelledby="list-title">
        <div className="list-heading">
          <div>
            <h2 id="list-title">All students</h2>
            <p>{loaded ? `${students.length} ${students.length === 1 ? "student" : "students"} in your records` : "Load your records to get started"}</p>
          </div>
          <div className="list-controls">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input aria-label="Search students" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." />
            </label>
            <button className="button button-secondary load-button" type="button" onClick={onLoad} disabled={loading}>
              <span aria-hidden="true">↻</span> {loading ? "Loading…" : "Load students"}
            </button>
          </div>
        </div>

        {!loaded ? (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">↻</span>
            <h3>Your student list is ready</h3>
            <p>Load student records from the server to see them here.</p>
            <button className="button button-primary" type="button" onClick={onLoad} disabled={loading}>{loading ? "Loading…" : "Load students"}</button>
          </div>
        ) : visibleStudents.length === 0 ? (
          <div className="empty-state compact-empty">
            <span className="empty-icon" aria-hidden="true">{students.length ? "⌕" : "+"}</span>
            <h3>{students.length ? "No students found" : "No student records yet"}</h3>
            <p>{students.length ? "Try a different search, or add a new student." : "Add a student to start building your class list."}</p>
            {!students.length && <button className="button button-primary" type="button" onClick={onAdd}>Add student</button>}
          </div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>STUDENT</th><th>SECTION</th><th>MARKS</th><th>GRADE</th><th>RESULT</th><th><span className="visually-hidden">Actions</span></th></tr>
              </thead>
              <tbody>
                {visibleStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <span className="student-avatar" aria-hidden="true">{initials(student.name)}</span>
                        <span><strong>{student.name}</strong><small>{student.id}</small></span>
                      </div>
                    </td>
                    <td><span className="section-value">{student.section}</span></td>
                    <td><strong className="marks-value">{student.marks}</strong><span className="marks-total"> / 100</span></td>
                    <td><span className="grade-pill">{student.grade}</span></td>
                    <td><span className={Number(student.marks) >= 40 ? "result-pass" : "result-needs-work"}><span className="result-dot" />{Number(student.marks) >= 40 ? "Passed" : "Needs work"}</span></td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-button" type="button" onClick={() => onView(student)} aria-label={`View ${student.name}`}>View</button>
                        <button className="icon-button" type="button" onClick={() => onEdit(student)} aria-label={`Edit ${student.name}`}>Edit</button>
                        <button className="icon-button delete-action" type="button" onClick={() => onDelete(student)} aria-label={`Delete ${student.name}`}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {loaded && students.length > 0 && <div className="table-footer">Showing {visibleStudents.length} of {students.length} students <span>Results are manually refreshed from the server</span></div>}
      </section>
    </>
  );
}
