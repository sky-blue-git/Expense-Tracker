const express = require("express");

const router = express.Router();

router.get('/', (req, res) => {
    res.send("Fetch all users");
})

router.post('/', (req, res) => {
    res.send("Adding a new user");
})

router.get('/:userId', (req, res) => {
    const id = req.params.userId;
    res.send(`Fetching user with ID: ${id}`)
})

module.exports = router;