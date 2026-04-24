const jwt = require("jsonwebtoken")
const userModel = require("../models/userModel")

const adminMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1]

    if (!token) {
      return res.status(400).json({ message: "Token missing" })
    }

    const decoded = jwt.verify(token, process.env.jwtSecret)
    const user = await userModel.findById(decoded.userId)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.userType !== "Admin") {
      return res.status(403).json({ message: "Access denied. Admins only!" })
    }

    req.userId = decoded.userId
    next()

  } catch (error) {
    res.status(401).json({ message: "Invalid token" })
  }
}

module.exports = adminMiddleware