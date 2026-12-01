const express = require('express');

const app = express();
// const productRouter = require('./routes/product');
// const categoryRouter = require('./routes/categories');
const bookRouter = require('./routes/books');

// app.use((req, res, next) => {
//     console.log(`${req.method} request made to ${req.url}`);
//     next();
// })

// app.use('/product', productRouter);
// app.use('/categories', categoryRouter);
app.use('/books', bookRouter);

// app.use((req, res) => {
//     res.status(404).send(`
//         <h1>404 - Page Not Found</h1>
//     `)
// })


app.listen(4000, () => {
    console.log("Server is up and running on port 4000! Ready to handle requests");
})

// app.get('/welcome/:username', (req, res) => {
//     const username = req.params.username;
//     const role = req.query.role;

//     res.send(`Welcome ${username}, your role is ${role}`);
// });