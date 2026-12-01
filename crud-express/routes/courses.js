const express = require('express');

const router = express.Router();

const courses = [
    { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
    { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }
];

const name = courses.map(i => i.name).join(", ");
router.get('/', (req, res) => {
    res.send(`courses: ${name}`);
})

router.get('/:courseId', (req, res) => {
    const id = req.params.courseId;
    const curr = courses.find(i => i.id == id);
    if (curr) {
        res.send(`course: ${curr.name}, Description: ${curr.description}`);
    }
    else {
        res.status(404).send("Course not found");
    }
})

module.exports = router;