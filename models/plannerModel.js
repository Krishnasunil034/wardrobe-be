const mongoose = require("mongoose")

const plannerSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
  },

  date: {
    type: String,  
    required: true
  },

  clothes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "wardrobe"  
    }
  ]

})

const PlannerModel = mongoose.model("planner", plannerSchema)

module.exports = PlannerModel