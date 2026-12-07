const mongoose = require('mongoose');
require('dotenv').config();
const batch = require('./models/batch');

mongoose.connect(process.env.MONGODB_URI)
    .then(() =>{
        console.log('Connected to MongoBD');

    })
    .catch((error) =>{
        console.log('error to connect to MongoDB', error)
    });

    const batches = [{
        productionDate: new Date(),
        productName: 'Classic Tiramisu',
        portions: 100,
        remaining: 100,
        status: 'Available'
    },
    {
        productionDate: new Date(),
        productName: 'Alcohol-Free Tiramisu',
        portions: 50,
        remaining: 50,
        status: 'Available'
    }
];
batch.insertMany(batches)
    .then(() =>{
        console.log('Batches saved successfully');
        mongoose.connection.close();
    })
    .catch((error) =>{
        console.log('error saving batches', error);
    });