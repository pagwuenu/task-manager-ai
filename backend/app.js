const express = require('express');

const app = express();
const tasks = [];
let nextId = 1;

app.use(express.json());

app.get('/tasks', (req, res) => {
	res.json(tasks);
});

app.post('/tasks', (req, res) => {
	const { title } = req.body || {};

	if (typeof title !== 'string' || !title.trim()) {
		return res.status(400).json({ error: 'A task title is required.' });
	}

	const task = { id: nextId++, title: title.trim(), completed: false };
	tasks.push(task);
	return res.status(201).json(task);
});

if (require.main === module) {
	app.listen(process.env.PORT || 3000);
}

module.exports = app;

