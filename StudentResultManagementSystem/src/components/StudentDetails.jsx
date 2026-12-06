function getResultLabel(marks) {
  return marks >= 40 ? "Passing result" : "Needs improvement";
}

export default function StudentDetails({ student, onBack, onEdit }) {
  return (
    <section className="panel details-panel" aria-labelledby="details-title">
      <button className="back-link" type="button" onClick={onBack}>← Back to students</button>
      <div className="detail-hero">
        <div className="student-avatar large-avatar" aria-hidden="true">
          {student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
        </div>
        <p className="eyebrow">STUDENT RESULT</p>
        <h2 id="details-title">{student.name}</h2>
        <p className="student-id">{student.id}</p>
      </div>
      <dl className="detail-grid">
        <div className="detail-item"><dt>Section</dt><dd>{student.section}</dd></div>
        <div className="detail-item"><dt>Marks</dt><dd>{student.marks}<span className="detail-suffix"> / 100</span></dd></div>
        <div className="detail-item"><dt>Grade</dt><dd><span className="grade-pill">{student.grade}</span></dd></div>
        <div className="detail-item"><dt>Result</dt><dd><span className={student.marks >= 40 ? "result-pass" : "result-needs-work"}>{getResultLabel(student.marks)}</span></dd></div>
      </dl>
      <div className="details-actions">
        <button className="button button-secondary" type="button" onClick={onBack}>Close details</button>
        <button className="button button-primary" type="button" onClick={onEdit}>Edit student</button>
      </div>
    </section>
  );
}
