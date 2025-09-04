const mongoose = require('mongoose');
const productSchema = mongoose.Schema({
    pname: String,
    pprice: Number,
    pdetails:String
})
const ProductModel = mongoose.model('product',
    productSchema);

    module.exports = ProductModel
