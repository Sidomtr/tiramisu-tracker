const express = require('express');
const router = express.Router();
const ingredients = require('../models/ingredients');
router.get('/', async (req, res) => {
    try {
        const allIngredients = await ingredients.find();
        res.json(allIngredients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
module.exports = router;