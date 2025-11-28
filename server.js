const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// CONNECT MONGO
mongoose
  mongoose.connect(
  "mongodb+srv://Hassan:Hassan12345@cluster0.tlvpc1f.mongodb.net/kanbanDB?retryWrites=true&w=majority&appName=Cluster0"
)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Error:", err));


// SCHEMA
const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: String,
  priority: String,
});

const Task = mongoose.model("Task", TaskSchema);

// ROUTES
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/tasks", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

app.put("/tasks/:id", async (req, res) => {
  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "deleted" });
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
