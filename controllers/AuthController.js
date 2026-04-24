
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

exports.registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({ message: "userName, email, and password are required" });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already registered" });
    }

    const newUser = new userModel({ userName, email, password });
    await newUser.save();

    res.status(201).json({ message: "Successfully registered", user: newUser });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


// Login User
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "User not registered" });
    }

    if (existingUser.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const payload = {
      email: existingUser.email,
      userId: existingUser._id,
    };

   
    const token = jwt.sign(payload, process.env.jwtSecret);

    res.status(200).json({ message: "Successfully logged in", token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get profile
exports.getProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password")
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    res.status(200).json({ message: "Profile fetched", data: user })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { userName, password } = req.body

    const updateData = {}
    if (userName) updateData.userName = userName
    if (password) updateData.password = password

    const updated = await userModel.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true }
    ).select("-password")

    res.status(200).json({ message: "Profile updated", data: updated })
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}