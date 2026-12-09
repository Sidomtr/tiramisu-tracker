const express = require ('express');
const productRoutes = require('./routes/productRoutes');
const ingredientsRoutes = require('./routes/ingredientsRoutes');
const batchRoutes = require('./routes/batchRoutes');
const salesRoutes = require('./routes/salesRoutes');
const mongoose = require('mongoose');
require('dotenv').config();


//create express app
const app = express();
app.use(express.json());
app.use(express.static('public'));
app.use('/api/products', productRoutes);
app.use('/api/ingredients', ingredientsRoutes);
app.use('/api/batches', batchRoutes);
app.use('/api/sales', salesRoutes);

//srver port
const port = process.env.PORT || 3000;
app.get('/', (req, res)=>{
    res.send('Welcome to the Tiramisu Tracker');
});

//connect to mongodb
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.log('MongoDB connection error:', error);
    });


//start server

app.listen(port, () => {
    console.log(`server running on port ${port}`);
});
