const path = require('path');
const getProducts = (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'view', 'index.html'),
        {
            dotfiles: 'allow'
        }
    );
}

const addProduct = (req, res) => {
    res.send("Adding a new product");
}

const getSingleProduct = (req, res) => {
    const id = req.params.productId;
    res.send(`Fetching product with ID: ${id}`)
}

module.exports = {
    getProducts,
    addProduct,
    getSingleProduct
}