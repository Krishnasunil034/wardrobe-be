const mongoose = require("mongoose");

const wardrobeSchema = new mongoose.Schema({
  clothName: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  color: {
    type: String,
    required: true,
  },

  brand: {
    type: String,
    required: true,
  },

  image: {
    type: String, 
    default: null,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },

  // Marketplace fields
  isForSale: {
    type: Boolean,
    default: false,
  },

  price: {
    type: Number,
    default: null,
  },
  condition: {
  type: String,
  default: null
},
isSold: {
  type: Boolean,
  default: false
},
buyerMail: {
  type: String,
  default: null
},

sellerMail: {
  type: String,
  default: null
}
});

const WardrobeModel = mongoose.model("wardrobe", wardrobeSchema);

module.exports = WardrobeModel;
