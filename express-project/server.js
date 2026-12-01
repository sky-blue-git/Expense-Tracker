const express = require('express');

const app = express();

app.use('/welcome', (req, res, next) => {
    req.user = "Guest";
    console.log("user is guest");
    next();
})

app.get('/welcome', (req, res) => {
    res.send(`
        <h1> Welcome, ${req.user} </h1>
    `)
})

app.get("/", (req, res) => {
    res.send("Hello from Express!");
})

app.listen(3000, () => {
    console.log("Server is up and running on port 3000! Ready to handle requests");
})

