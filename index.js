const express = require('express');
const { Low, JSONFile } = require('lowdb');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
const file = path.join(__dirname, 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);
async function init() { await db.read(); db.data ||= { tasks: [] }; await db.write(); }
init();
app.get('/tasks', async (req, res) => { await db.read(); res.json(db.data.tasks); });
app.post('/tasks', async (req, res) => { const task = { id: `t${Date.now()}`, ...req.body }; db.data.tasks.unshift(task); await db.write(); res.status(201).json(task); });
app.put('/tasks/:id', async (req, res) => { await db.read(); const id = req.params.id; const i = db.data.tasks.findIndex(t => t.id === id); if (i === -1) return res.status(404).send('Not found'); db.data.tasks[i] = { ...db.data.tasks[i], ...req.body }; await db.write(); res.json(db.data.tasks[i]); });
app.delete('/tasks/:id', async (req, res) => { await db.read(); const id = req.params.id; db.data.tasks = db.data.tasks.filter(t => t.id !== id); await db.write(); res.status(204).send(); });
const PORT = process.env.PORT || 4000; app.listen(PORT, () => console.log('Backend running on', PORT));
