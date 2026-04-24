const userModel = require("../models/userModel")

const PlannerModel = require("../models/plannerModel")
const WardrobeModel = require("../models/wardrobeModel.js")


// Get dashboard stats
exports.getStats = async (req, res) => {
  try {
    const totalUsers = await userModel.countDocuments()
    const totalClothes = await WardrobeModel.countDocuments()
    const itemsForSale = await WardrobeModel.countDocuments({ isForSale: true })
    const totalPlans = await PlannerModel.countDocuments()

    res.status(200).json({
      message: "Stats fetched successfully",
      data: { totalUsers, totalClothes, itemsForSale, totalPlans }
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find().select("-password")
    res.status(200).json({ message: "Users fetched", data: users })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params
    await userModel.findByIdAndDelete(id)
    await WardrobeModel.deleteMany({ userId: id }) 
    res.status(200).json({ message: "User deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get all clothes
exports.getAllClothes = async (req, res) => {
  try {
    const clothes = await WardrobeModel.find().populate("userId", "userName email")
    res.status(200).json({ message: "Clothes fetched", data: clothes })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Delete cloth
exports.deleteCloth = async (req, res) => {
  try {
    const { id } = req.params
    await WardrobeModel.findByIdAndDelete(id)
    res.status(200).json({ message: "Cloth deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Get marketplace items
exports.getMarketplaceItems = async (req, res) => {
  try {
    const items = await WardrobeModel.find({ isForSale: true })
      .populate("userId", "userName email")
    res.status(200).json({ message: "Marketplace fetched", data: items })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}