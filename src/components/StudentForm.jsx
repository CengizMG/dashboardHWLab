import { useState } from "react";

function StudentForm({ onAdd, students }) {
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasyonlar
    if (!name.trim() || grade === "") {
      setError("Please fill in all fields.");
      return;
    }

    const gradeNum = Number(grade);
    if (gradeNum < 0 || gradeNum > 100) {
      setError("Grade must be 0-100.");
      return;
    }

    // Aynı isim kontrolü (Duplicate check)
    if (students.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
      setError("Student already exists!");
      return;
    }

    onAdd({ id: Date.now(), name, grade: gradeNum });
    setName("");
    setGrade("");
    setError("");
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input input-grade"
        type="number"
        placeholder="Grade"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">
        Add
      </button>
      {error && <span className="form-error">{error}</span>}
    </form>
  );
}

export default StudentForm;
