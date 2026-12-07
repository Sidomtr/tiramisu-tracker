const mongoose = require('mongoose');
const ingredientsSchema = new mongoose.Schema({
    recipeName: {
        type: String,
        required: true
    },

    itemName: {
        type: String,
        required: true
    },
    unit: {
        type: String,
        required: true
    },
    recipeQuantity: {
        type: Number,
        required: true
    },
    cost: {
        type: Number,
        required: true
    }

});
const ingredients = mongoose.model('ingredients', ingredientsSchema);
module.exports = ingredients;