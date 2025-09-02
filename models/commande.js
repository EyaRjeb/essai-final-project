const mongoose = require('mongoose');
const { Schema } = mongoose; 

const commandeSchema = new Schema({
  nameuser: String,
  nameproduct: String,
  date: String,
  price: Number,
  quantity: { type: Number, default: 1, min: 1, max: 999 },
  status: {type:String ,default:"non confirmé"}
});


  const Commande = mongoose.model('Commande', commandeSchema);

  module.exports=Commande;