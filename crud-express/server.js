const express = require('express');

const app = express();

const studentsRouter = require("./routes/students");
const coursesRouter = require("./routes/courses");

app.use('/students', studentsRouter);
app.use('/courses', coursesRouter);

app.get('/', (req, res) => {
    res.send("Welcome to the Student & Course Portal API!");
})

app.use((req, res) => {
    res.status(404).send("Page not found");
})

app.listen(3000, () => {
    console.log("The server is running on port number 3000");
})