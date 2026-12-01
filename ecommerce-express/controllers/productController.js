const getProducts = (req, res) => {
    res.send("Fetch all products");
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