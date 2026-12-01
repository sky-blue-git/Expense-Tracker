const express = require('express');

const app = express();

app.use((req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next();
})

app.get('/products', (req, res) => {
    res.send('Here is the list of all products.')
})

app.post('/products', (req, res) => {
    res.send('A new product has been added.')
})

app.get('/categories', (req, res) => {
    res.send('Here is the list of all categories.')
})
app.post('/categories', (req, res) => {
    res.send('A new category has been created.')
})

// app.use((req, res) => {
//     res.status(404).send(`
//         <h1>404 - Page Not Found</h1>
//     `)
// })

// app.get('/welcome/:username', (req, res) => {
//     const username = req.params.username;
//     const role = req.query.role;

//     res.send(`Welcome ${username}, your role is ${role}`);
// });


app.listen(4000, () => {
    console.log("Server is up and running on port 3000! Ready to handle requests");
})

