
const express = require('express');
const router = express.Router();

const batch = require('../models/batch');

// Get all production batches
router.get('/', async (req, res) => {
    try {
        const allBatches = await batch.find();
        res.json(allBatches);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Reset stock for a product by creating a new batch
router.post('/reset-stock', async (req, res) => {
    try {
        const { productName, portions } = req.body;

        if (!productName || !Number.isInteger(portions) || portions < 1) {
            return res.status(400).json({
                message: 'Please provide a valid product and stock quantity.'
            });
        }

        const newBatch = new batch({
            productionDate: new Date(),
            productName,
            portions,
            remaining: portions,
            status: 'Available'
        });

        // Mark previous batches for this product as completed
        await batch.updateMany(
            { productName },
            { $set: { status: 'Completed' } }
        );

// Save the new batch as the current available batch
const savedBatch = await newBatch.save();
        res.status(201).json(savedBatch);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
