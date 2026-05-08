const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  text: String,
  priority: String,
  done: {
    type: Boolean,
    default: false
  },
  ts: Number
});

module.exports = mongoose.model("Todo", todoSchema);