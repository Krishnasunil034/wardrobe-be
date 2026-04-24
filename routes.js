const express=require('express')
const { registerUser, loginUser, getProfile, updateProfile } = require('./controllers/AuthController')
const upload = require('./middlewares/multerMiddleware')
const JWTMiddleware = require('./middlewares/JWTMiddleware')
const { addCloth, getMyClothes, sellCloth, getMarketplace, buyCloth, getSellerClothes, getBuyerClothes, markAsSold } = require('./controllers/wardrobeController')
const { addPlanner, getPlanner, deletePlanner } = require('./controllers/plannerController')
const { getStats, getAllUsers, deleteUser, deleteCloth, getAllClothes, getMarketplaceItems } = require('./controllers/AdminController')
const adminMiddleware = require('./middlewares/adminMiddleware')


const router= express.Router()

router.post('/registerUser',registerUser)
router.post('/loginUser',loginUser)

router.get("/getProfile", JWTMiddleware, getProfile)
router.put("/updateProfile", JWTMiddleware, updateProfile)

router.get("/admin/stats", adminMiddleware, getStats)
router.get("/admin/users", adminMiddleware, getAllUsers)
router.delete("/admin/user/:id", adminMiddleware, deleteUser)
router.get("/admin/clothes", adminMiddleware, getAllClothes)
router.delete("/admin/cloth/:id", adminMiddleware, deleteCloth)
router.get("/admin/marketplace", adminMiddleware, getMarketplaceItems)

router.post("/addCloth", JWTMiddleware, upload.single("image"), addCloth)  // multer only here
router.get("/getMyClothes", JWTMiddleware, getMyClothes)   // no multer
router.put("/sellCloth", JWTMiddleware, sellCloth)          // no multer
router.get("/getMarketplace", JWTMiddleware, getMarketplace) 

// Planner routes
router.post("/addPlanner", JWTMiddleware, addPlanner)
router.get("/getPlanner", JWTMiddleware, getPlanner)
router.delete("/deletePlanner/:date", JWTMiddleware, deletePlanner)
//payment
router.get("/buyCloth/:id", JWTMiddleware, buyCloth)
router.get("/getSellerClothes", JWTMiddleware, getSellerClothes)
router.get("/getBuyerClothes", JWTMiddleware, getBuyerClothes)

router.put("/markAsSold/:clothId", JWTMiddleware, markAsSold)

module.exports=router

