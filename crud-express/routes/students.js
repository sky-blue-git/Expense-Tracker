const express = require('express');

const router = express.Router();

const students = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];

const names = students.map(i => i.name).join(', ');
router.get('/', (req, res) => {
    res.send(`Students: ${names}`);
})

router.get('/:studentId', (req, res) => {
    const id = req.params.studentId;
    const curr = students.find(i => i.id == id);
    if (curr) {
        res.send(`Student: ${curr.name}`);
    }
    else {
        res.status(404).send("Student not found");
    }
})
module.exports = router;