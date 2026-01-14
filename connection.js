const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://mebeenathimothy_db_user:mebee123@mebee.febn209.mongodb.net/employeeapp?retryWrites=true&w=majority"
  )
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) =>
    console.error("❌ MongoDB connection error:", err.message)
  );

module.exports = mongoose;
