const express = require('express');

const app = express();
const userRouter = require('./routes/userRoutes');
const productRouter = require('./routes/productRoutes');
const cartRouter = require('./routes/cartRoutes');

app.get('/', (req, res) => {
    res.send("Hello");
})

app.use('/users', userRouter)
app.use('/products', productRouter)
app.use('/cart', cartRouter)

app.listen(3000, () => {
    console.log("server is running in port 3000.");
})