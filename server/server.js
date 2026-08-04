const express = require("express");
const cors = require("cors"); 
const mongoose = require("mongoose");
require("dotenv").config();  

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes"); 
const courseRoutes = require("./routes/courseRoutes");

const app = express(); 
app.use(cors()); 
app.use(express.json());  

app.use("/api/auth", authRoutes); 
app.use("/api/users", userRoutes); 
app.use("/api/courses", courseRoutes);

app.get("/", (req, res) => {
  res.json({ 
    message: "EduConnect API is running"
  }); 
});  
mongoose
.connect(process.env.MONGO_URI) 
.then(() => {
  console.log("MongoDB Connected");

const PORT = process.env.PORT || 5000;  

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
 }); 
}) 
.catch((error) => {
   console.error("MongoDB connection error:", error);
});