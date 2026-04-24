const PlannerModel = require("../models/plannerModel")

// Save outfit for a date
exports.addPlanner = async (req, res) => {
  try {
    const { date, clothes } = req.body

    if (!date || !clothes || clothes.length === 0) {
      return res.status(400).json({ message: "Date and clothes are required" })
    }

  
    const existing = await PlannerModel.findOne({ 
      userId: req.userId, 
      date 
    })

    if (existing) {
    
      existing.clothes = clothes
      await existing.save()
      return res.status(200).json({ 
        message: "Planner updated successfully", 
        data: existing 
      })
    }

  
    const newPlan = new PlannerModel({
      userId: req.userId,
      date,
      clothes
    })

    await newPlan.save()

    res.status(200).json({ 
      message: "Planner saved successfully", 
      data: newPlan 
    })

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get all planned outfits for logged in user
exports.getPlanner = async (req, res) => {
  try {
    const plans = await PlannerModel.find({ userId: req.userId })
      .populate("clothes")  

    res.status(200).json({ 
      message: "Planner fetched successfully", 
      data: plans 
    })

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Delete a plan by date
exports.deletePlanner = async (req, res) => {
  try {
    const { date } = req.params

    await PlannerModel.findOneAndDelete({ 
      userId: req.userId, 
      date 
    })

    res.status(200).json({ message: "Planner deleted successfully" })

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}