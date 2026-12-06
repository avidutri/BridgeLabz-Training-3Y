import { useState } from "react";

const EMPTY_FORM = { name: "", section: "", marks: "", grade: "" };

export default function StudentForm({ student, onSubmit, onCancel, busy }) {
  const [form, setForm] = useState(student ? {
    name: student.name,
    section: student.section,
    marks: String(student.marks),
    grade: student.grade,
  } : EMPTY_FORM);
  const [validationError, setValidationError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const marks = Number(form.marks);

    if (!form.name.trim() || !form.section.trim() || !form.grade || form.marks === "") {
      setValidationError("Complete every field before saving.");
      return;
    }

    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
      setValidationError("Marks must be a number between 0 and 100.");
      return;
    }

    setValidationError("");
    onSubmit({
      name: form.name.trim(),
      section: form.section.trim(),
      marks,
      grade: form.grade,
    });
  }

  return (
    <section className="panel form-panel" aria-labelledby="form-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">STUDENT RECORD</p>
          <h2 id="form-title">{student ? "Edit student" : "Add a student"}</h2>
        </div>
        <span className="heading-icon" aria-hidden="true">{student ? "✎" : "+"}</span>
      </div>
      <p className="panel-intro">Enter the student information below. All fields are required.</p>
      <form className="student-form" onSubmit={handleSubmit}>
        <label>
          Student name
          <input name="name" value={form.name} onChange={updateField} placeholder="e.g. Sam Taylor" autoComplete="name" required />
        </label>
        <div className="form-row">
          <label>
            Section
            <input name="section" value={form.section} onChange={updateField} placeholder="e.g. A" maxLength="20" required />
          </label>
          <label>
            Marks <span className="label-hint">out of 100</span>
            <input name="marks" type="number" min="0" max="100" step="any" value={form.marks} onChange={updateField} placeholder="0–100" required />
          </label>
        </div>
        <label>
          Grade
          <select name="grade" value={form.grade} onChange={updateField} required>
            <option value="" disabled>Select a grade</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
        </label>
        {validationError && <p className="form-error" role="alert">{validationError}</p>}
        <div className="form-actions">
          <button className="button button-secondary" type="button" onClick={onCancel} disabled={busy}>Cancel</button>
          <button className="button button-primary" type="submit" disabled={busy}>
            {busy ? "Saving…" : student ? "Save changes" : "Add student"}
          </button>
        </div>
      </form>
    </section>
  );
}
