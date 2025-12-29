function StudentItem({ student, onDelete }) {
  // Milestone 3: Geçti/Kaldı mantığı
  const isPassed = student.grade >= 60;

  return (
    <li
      className={`student-item ${isPassed ? "student-pass" : "student-fail"}`}
    >
      <div>
        <span className="student-name">{student.name}</span>
        <span className="student-grade">{student.grade}</span>
        <span className="student-status">{isPassed ? "Pass" : "Fail"}</span>
      </div>
      {/* Milestone 3: Silme butonu */}
      <button className="delete-btn" onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </li>
  );
}

export default StudentItem;
