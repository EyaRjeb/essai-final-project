const mongoose = require("mongoose");
const { Schema } = mongoose;  

const productSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  images: [String],
  colors: [String],
  category: { type: String, enum: ["rackets","balls","bags","shoes","outfits","accessories"], required: true },
  stock: { type: Number, default: 0 },
  brand: String,
  rating: { type: Number, default: 0, min: 0, max: 5 }
}, { timestamps: true });

module.exports = mongoose.model("product", productSchema);
