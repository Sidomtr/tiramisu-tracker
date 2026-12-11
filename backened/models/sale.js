const mongoose = require('mongoose');
const saleSchema = new mongoose.Schema({
    saleDate: {
        type: Date,
        required: true
    },
    productName: {
        type: String,
        required: true
    },
        batchId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'batch',
        required: false
    },
    portionsSold: {
        type: Number,
        required: true,
        default: 0
    },
    totalRevenue: {
        type: Number,
        required: true,
        default: 0
    },
    wasted: {
        type: Number,
        required: true,
        default: 0
    },
    remaining: {
        type:Number,
        required:true,
        default:0
    },
    dayName: {
        type: String,
        required: true
    }
});
const sale = mongoose.model('sale', saleSchema);
module.exports = sale;