const express = require("express");

const router = express.Router();

router.get('/', (req, res) => {
    res.send("Fetch all products");
})

router.post('/', (req, res) => {
    res.send("Adding a new product");
})

router.get('/:productId', (req, res) => {
    const id = req.params.productId;
    res.send(`Fetching product with ID: ${id}`)
})

module.exports = router;