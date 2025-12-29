import { useState } from "react";
import "./styles/lab-styles.css";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import StudentControls from "./components/StudentControls";

const initialStudents = [
  { id: 1, name: "Ali", grade: 85 },
  { id: 2, name: "Siti", grade: 72 },
  { id: 3, name: "Rahim", grade: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");

  const addStudent = (newStudent) => setStudents([...students, newStudent]);
  const deleteStudent = (id) =>
    setStudents(students.filter((s) => s.id !== id));

  // DERIVED DATA (Filtreleme ve Arama Mantığı)
  const visibleStudents = students
    .filter((s) => {
      if (filter === "pass") return s.grade >= 60;
      if (filter === "fail") return s.grade < 60;
      return true;
    })
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortOrder === "desc" ? b.grade - a.grade : a.grade - b.grade
    );

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>

      <StudentForm onAdd={addStudent} students={students} />

      <StudentControls
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {visibleStudents.length > 0 ? (
        <StudentList students={visibleStudents} onDelete={deleteStudent} />
      ) : (
        <p className="no-data">
          {search ? `No students match "${search}"` : "No students yet."}
        </p>
      )}
    </div>
  );
}

export default App;
