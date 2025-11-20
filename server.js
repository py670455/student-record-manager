const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// In-memory array of students
let students = [
  { id: 1, name: "Amit", marks: 85 }
];

// 1. GET /students → Return all students
app.get("/students", (req, res) => {
  res.json(students);
});

// 2. POST /students → Add a new student
app.post("/students", (req, res) => {
  const { name, marks } = req.body;
  if (!name || marks === undefined) {
    return res.status(400).json({ error: "Name and marks are required!" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    marks
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 3. GET /students/:id → Return student by ID
app.get("/students/:id", (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find(s => s.id === studentId);

  if (!student) {
    return res.status(404).json({ error: "Student not found!" });
  }

  res.json(student);
});

// Server start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
