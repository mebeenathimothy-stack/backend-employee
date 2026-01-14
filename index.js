import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Employee from "./models/Employee.js";
import "./connection.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/employees", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});

app.post("/employees", async (req, res) => {
  await Employee.create(req.body);
  res.json({ message: "Employee added" });
});

app.delete("/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
