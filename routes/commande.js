const express=require("express");
const Commande = require("../models/commande");


const commandeRouter=express.Router()

//add commande 
commandeRouter.post("/add", async (req, res) => {
    try {
      let newcommande = new Commande(req.body);
      let result = await newcommande.save();
      res.send({ commande: result, msg: "commande is added" });
    } catch (error) {
      console.log(error)
      
    }
  })

//get all users 
commandeRouter.get("/", async(req, res)=>{
    try {
        let result= await Commande.find();
        res.send({commandes:result, msg:"all commande"}) 
    }   catch (error)  {
        console.log(error)
    }
})


//get one commande 
commandeRouter.get("/:id", async(req, res)=>{
    try {
        let result= await Commande.findById(req.params.id);
        res.send({commande:result, msg:"one commande"}) 
    }   catch (error)  {
        console.log(error)
    }
})



//delete commande
commandeRouter.delete("/:id", async(req, res)=>{
    try {
        let result= await Commande.findByIdAndDelete(req.params.id);
        res.send({msg:"commande is deleted"}) 
    }   catch (error)  {
        console.log(error)
    }
})



//update commande
commandeRouter.put("/:id", async(req, res)=>{
    try {
        let result= await Commande.findByIdAndUpdate(
            {_id:req.params.id},
            {$set:{...req.body}},
            {new: true} // Retourne la commande mise à jour
        );
        res.send({commande: result, msg:"commande is updated"}) 
    }   catch (error)  {
        console.log(error)
        res.status(500).send({msg: "Error updating commande", error: error.message})
    }
})


module.exports=commandeRouter