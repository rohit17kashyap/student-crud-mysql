const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all students
router.get('/', (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add new student
router.post('/', (req, res) => {
  const { name, email, course, address, mobile, dob } = req.body;

  if (!name || !email || !course || !address || !mobile || !dob) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const sql = 'INSERT INTO students (name, email, course, address, mobile, dob) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [name, email, course, address, mobile, dob], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Student added successfully ✅', id: result.insertId });
  });
});

// PUT update student
router.put('/:id', (req, res) => {
  const { name, email, course, address, mobile, dob } = req.body;
  const { id } = req.params;

  const sql = 'UPDATE students SET name=?, email=?, course=?, address=?, mobile=?, dob=? WHERE id=?';
  db.query(sql, [name, email, course, address, mobile, dob, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Student updated successfully ✅' });
  });
});

// DELETE student
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM students WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Student deleted successfully ✅' });
  });
});

module.exports = router;