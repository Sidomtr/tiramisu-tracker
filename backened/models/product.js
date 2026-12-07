const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    productPrice: {
        type: Number,
        required: true
    },
    availableStock: {
        type: Number,
        required: true,
        default: 0
    },
    isAvailable: {
        type: Boolean,
        required: true,
        default: true
    },
    description: {
        type: String,
        required: false
    }
});
const Product = mongoose.model('Product', productSchema);
module.exports = Product;