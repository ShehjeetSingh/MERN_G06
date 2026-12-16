import { useState } from "react";
import EnrollmentCard from "./EnrollmentCard.jsx";

function App() {
  // state for the list
  const [students, setStudents] = useState([
    { id: 1, name: "Arjun Mehta", rollNo: "2410991001", course: "Web Development" },
    { id: 2, name: "Simran Kaur", rollNo: "2410991002", course: "Machine Learning" },
  ]);

  // state for controlled form inputs
  const [form, setForm] = useState({ name: "", rollNo: "", course: "Web Development" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name.trim().length < 3) return setError("Name must be at least 3 characters.");
    if (!/^\d{10}$/.test(form.rollNo)) return setError("Roll number must be 10 digits.");
    if (students.some(s => s.rollNo === form.rollNo)) return setError("This roll number is already enrolled.");

    setStudents([...students, { id: Date.now(), ...form, name: form.name.trim() }]);
    setForm({ name: "", rollNo: "", course: "Web Development" });
    setError("");
  }

  function removeStudent(id) {
    setStudents(students.filter(s => s.id !== id));
  }

  return (
    <div className="box">
      <h1>Course Enrollment</h1>

      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rohan Sharma" />

        <label>Roll Number</label>
        <input name="rollNo" value={form.rollNo} onChange={handleChange} placeholder="10 digits" />

        <label>Course</label>
        <select name="course" value={form.course} onChange={handleChange}>
          <option>Web Development</option>
          <option>Machine Learning</option>
          <option>Cloud Computing</option>
        </select>

        <div className="err">{error}</div>
        <button type="submit">Enroll</button>
      </form>

      <h2>Enrolled Students ({students.length})</h2>
      {students.length === 0 && <p>No students enrolled.</p>}
      {students.map(s => (
        <EnrollmentCard
          key={s.id}
          name={s.name}
          rollNo={s.rollNo}
          course={s.course}
          onRemove={() => removeStudent(s.id)}
        />
      ))}
    </div>
  );
}

export default App;
