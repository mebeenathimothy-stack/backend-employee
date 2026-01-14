import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data (NO DATABASE)
let employees = [
  {
    id: 1,
    name: "Margret John",
    role: "Knowledge Officer",
    code: "KO 551",
    image: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 2,
    name: "Shankaran T",
    role: "Lead Knowledge Officer",
    code: "LKO 123",
    image: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 3,
    name: "Ameen M",
    role: "HR",
    code: "IN 54",
    image: "https://i.pravatar.cc/150?img=32"
  }
];

// GET all employees
app.get("/api/employees", (req, res) => {
  res.json(employees);
});

// DELETE employee
app.delete("/api/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  employees = employees.filter(emp => emp.id !== id);
  res.json({ message: "Employee deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
