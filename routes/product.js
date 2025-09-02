const express=require("express");
const Product = require("../models/product");


const productRouter=express.Router()

//add product 
productRouter.post("/add", async (req, res) => {
    try {
      let newproduct = new Product(req.body);
      let result = await newproduct.save();
      res.status(201).send({ product: result, msg: "Product added successfully" });
    } catch (error) {
      console.log(error);
      res.status(400).send({ msg: "Error adding product", error: error.message });
    }
  })

//get all products 
productRouter.get("/", async(req, res)=>{
    try {
        let result= await Product.find();
        res.status(200).send({product:result, msg:"All products retrieved successfully"}) 
    }   catch (error)  {
        console.log(error);
        res.status(500).send({ msg: "Error retrieving products", error: error.message });
    }
})


//get one product 
productRouter.get("/:id", async(req, res)=>{
    try {
        let result= await Product.findById(req.params.id);
        if (!result) {
            return res.status(404).send({ msg: "Product not found" });
        }
        res.status(200).send({product:result, msg:"Product retrieved successfully"}) 
    }   catch (error)  {
        console.log(error);
        res.status(500).send({ msg: "Error retrieving product", error: error.message });
    }
})


//get products by category
productRouter.get("/category/:category", async(req, res)=>{
    try {
        let result= await Product.find({ category: req.params.category });
        res.status(200).send({product:result, msg:`Products in category ${req.params.category} retrieved successfully`}) 
    }   catch (error)  {
        console.log(error);
        res.status(500).send({ msg: "Error retrieving products by category", error: error.message });
    }
})

//search products by name or description
productRouter.get("/search/:query", async(req, res)=>{
    try {
        let result= await Product.find({
            $or: [
                { name: { $regex: req.params.query, $options: 'i' } },
                { description: { $regex: req.params.query, $options: 'i' } },
                { brand: { $regex: req.params.query, $options: 'i' } }
            ]
        });
        res.status(200).send({product:result, msg:`Search results for "${req.params.query}" retrieved successfully`}) 
    }   catch (error)  {
        console.log(error);
        res.status(500).send({ msg: "Error searching products", error: error.message });
    }
})

//delete product
productRouter.delete("/:id", async(req, res)=>{
    try {
        let result= await Product.findByIdAndDelete(req.params.id);
        if (!result) {
            return res.status(404).send({ msg: "Product not found" });
        }
        res.status(200).send({msg:"Product deleted successfully"}) 
    }   catch (error)  {
        console.log(error);
        res.status(500).send({ msg: "Error deleting product", error: error.message });
    }
})



//update product
productRouter.put("/:id", async(req, res)=>{
    try {
        let result= await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!result) {
            return res.status(404).send({ msg: "Product not found" });
        }
        res.status(200).send({msg:"Product updated successfully", product: result}) 
    }   catch (error)  {
        console.log(error);
        res.status(500).send({ msg: "Error updating product", error: error.message });
    }
})

module.exports=productRouter
