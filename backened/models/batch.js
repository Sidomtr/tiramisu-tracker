const mongoose = require('mongoose');
const batchSchema = new mongoose.Schema({
    productionDate: {
        type: Date,
        required: true
    },
    productName: {
        type: String,
        required: true
    },
    portions: {
        type: Number,
        required: true
    },
    remaining: {
        type: Number,
        required: true,
        default: 0
    },
    status: {
        type: String,
        required: true,
        default: 'Available'
    }

});
const batch = mongoose.model('batch', batchSchema);
module.exports = batch;