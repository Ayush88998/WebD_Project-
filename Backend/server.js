const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/momentumDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// routes
const todoRoutes = require("./routes/todoRoutes");
app.use("/api/todos", todoRoutes);

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});