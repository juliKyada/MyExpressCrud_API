var express = require('express');
var router = express.Router();
var ProductModel = require('../models/product')


router.get('/add-product', function(req, res, next) {
  res.render('add-product');
});

router.post('/add-product-process',function(req,res,next){
  var productData = {
    pname:req.body.txt1,
    pprice:req.body.txt2,
    pdetails:req.body.txt3

  }
  var myData = ProductModel(productData)
  myData.save()
  .then(()=>{
    res.send("Record Added")
  })
  .catch(err=>console.log(err))
});

router.get('/display-product',function(req,res,next){
  ProductModel.find()
  .then(data=>{
    console.log(data)
    res.render('display-product', {mydata:data})
  })
  .catch(err=>console.log(err))
  });

  router.get('/display-product-api',function(req,res,next){
  ProductModel.find()
  .then(data=>{
    console.log(data)
    res.json(data)
  })
    .catch(err=>console.log(err))
  });



module.exports = router;
