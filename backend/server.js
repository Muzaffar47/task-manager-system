const express = require('express');
const app = express();
const PORT = 5000;

// Middleware: This allows the server to understand JSON data sent in a POST request
app.use(express.json());

// Dummy Data (Temporary Database)
let tasks = [
  { id: 1, title: "Learn Node.js", description: "Complete week 1 task", status: "In Progress" },
  { id: 2, title: "Build API", description: "Create REST endpoints", status: "Pending" }
];

// --- API ENDPOINTS ---

// 1. GET /tasks - Fetch all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// 2. GET /tasks/:id - Fetch a single task by ID
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).send('Task not found');
  res.json(task);
});

// 3. POST /tasks - Add a new task
app.post('/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    description: req.body.description,
    status: req.body.status || "Pending"
  };
  tasks.push(newTask);
  res.status(201).json(newTask); // 201 means "Created Successfully"
});

// 4. PUT /tasks/:id - Update a task
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).send('Task not found');

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.status = req.body.status || task.status;

  res.json(task);
});

// 5. DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).send(); // 204 means "No Content" (Successful deletion)
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});