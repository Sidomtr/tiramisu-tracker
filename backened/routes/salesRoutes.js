
const express = require('express');
const router = express.Router();

const sale = require('../models/sale');
const batch = require('../models/batch');

// Get all sales records
router.get('/', async (req, res) => {
    try {
        const allSales = await sale.find();
        res.json(allSales);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Record a new sale
router.post('/', async (req, res) => {
    try {
        const {
            saleDate,
            productName,
            portionsSold,
            wasted
        } = req.body;

        if (!saleDate || !productName ||
            !Number.isInteger(portionsSold) ||
            portionsSold < 1 ||
            !Number.isInteger(wasted) ||
            wasted < 0) {
            return res.status(400).json({
                message: 'Please enter valid sale information.'
            });
        }

        // Find the latest batch for this product
        const currentBatch = await batch.findOne({ productName })
            .sort({ productionDate: -1, _id: -1 });

        if (!currentBatch) {
            return res.status(404).json({
                message: 'No production batch found for this product.'
            });
        }

        // Check whether this is the original batch
        const batchCount = await batch.countDocuments({ productName });
        const isOriginalBatch = batchCount === 1;

        // Find previous sales linked to this batch
        const previousSales = await sale.find({
            batchId: currentBatch._id
        });

        let alreadyUsed = previousSales.reduce(
            (total, item) =>
                total + item.portionsSold + item.wasted, 0
        );

        // Include older sales without batchId for the original batch
        if (isOriginalBatch) {
            const oldSales = await sale.find({
                productName,
                batchId: { $exists: false }
            });

            alreadyUsed += oldSales.reduce(
                (total, item) =>
                    total + item.portionsSold + item.wasted, 0
            );
        }

        const availableStock = currentBatch.portions - alreadyUsed;

        if (portionsSold + wasted > availableStock) {
            return res.status(400).json({
                message: `Not enough stock. Available: ${availableStock}`
            });
        }

        const date = new Date(saleDate);

        if (isNaN(date.getTime())) {
            return res.status(400).json({
                message: 'Invalid sale date.'
            });
        }

        const newSale = new sale({
            saleDate: date,
            productName,
            batchId: currentBatch._id,
            portionsSold,
            totalRevenue: portionsSold * 6,
            wasted,
            remaining: availableStock - portionsSold - wasted,
            dayName: date.toLocaleDateString('en-GB', {
                weekday: 'long',
                timeZone: 'UTC'
            })
        });

        const savedSale = await newSale.save();

        res.status(201).json(savedSale);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
