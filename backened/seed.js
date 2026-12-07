const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/product');

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.log('MongoDB connection error:', error);
    });

    const newProduct = [
        new Product({
        productName: 'Classic Tiramisu',
        productPrice: 6,
        availableStock: 100,
        isAvailable: true,
    }),
        new Product({
            productName: 'Alcohol-Free Tiramisu',
            productPrice: 6,
            availableStock: 50,
            isAvailable: true,
        }) 
];

Product.insertMany(newProduct)
    .then(() =>{
        console.log('Product saved successfully!');
        mongoose.connection.close();
    })
    .catch((error) =>{
        console.log('error saving', error);
        mongoose.connection.close();
    });