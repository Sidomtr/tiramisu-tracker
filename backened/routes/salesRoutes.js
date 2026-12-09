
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

        const batches = await batch.find({ productName });

        const totalProduced = batches.reduce(
            (total, item) => total + item.portions, 0
        );

        const previousSales = await sale.find({ productName });

        const alreadyUsed = previousSales.reduce(
            (total, item) =>
                total + item.portionsSold + item.wasted, 0
        );

        const availableStock = totalProduced - alreadyUsed;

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
