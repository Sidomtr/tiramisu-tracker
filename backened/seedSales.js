const mongoose = require('mongoose');
require('dotenv').config();
const sale = require('./models/sale');
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((error) => {
        console.log('Error connecting to MongoDB:', error);
    });

    const sales = [{
        saleDate: new Date('04/12/2026'),
        productName: 'Classic Tiramisu',
        portionsSold: 25,
        totalRevenue: 150,
        wasted: 2,
        remaining: 73,
        dayName: 'Wednesday'
    },
    {
      
        saleDate: new Date('2026-12-02'),
        productName: 'Alcohol-Free Tiramisu',
        portionsSold: 15,
        totalRevenue: 90,
        wasted: 1,
        remaining: 34,
        dayName: 'Wednesday'

    }];
    sale.insertMany(sales)
    .then(() => {
        console.log('Sales saved successfully');
    })
    .catch((error) => {
        console.log('Error saving sales:', error);
    });