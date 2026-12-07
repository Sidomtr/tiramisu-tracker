
const express = require('express');
const router = express.Router();

const sale = require('../models/sale');

// Get all sales records
router.get('/', async (req, res) => {
    try {
        const allSales = await sale.find();
        res.json(allSales);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
