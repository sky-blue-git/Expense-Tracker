const getUsers = (req, res) => {
    res.send("Fetch all users");
}

const addUser = (req, res) => {
    res.send("Adding a new user");
}

const getSingleUser = (req, res) => {
    const id = req.params.productId;
    res.send(`Fetching user with ID: ${id}`)
}

module.exports = {
    getUsers,
    addUser,
    getSingleUser
}