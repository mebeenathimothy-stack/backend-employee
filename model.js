const mongoose = require("mongoose");

// Employee Schema
const employeeSchema = new mongoose.Schema(
  {
    EmpName: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    empId: {
      type: String,
      required: true,
      unique: true,
    },
    img_url: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Export Model
module.exports = mongoose.model("Employee", employeeSchema);
