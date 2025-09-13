const express = require('express');
const router = express.Router();

// temporary in-memory database
let employees = [];

// POST route – form se data save karne ke liye
router.post('/', (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Please fill all fields' });
  }
  const newEmployee = { id: employees.length + 1, name, email, phone };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// GET route – saare employees dikhane ke liye
router.get('/', (req, res) => {
  res.json(employees);
});

module.exports = router;
