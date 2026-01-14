import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: String,
  role: String,
  code: String,
  image: String
});

export default mongoose.model("Employee", employeeSchema);
