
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

module.exports = router;
