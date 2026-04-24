const WardrobeModel = require("../models/wardrobeModel.js")

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)
// Add Cloth
exports.addCloth = async (req, res) => {
  try {
    const { clothName, category, color, brand } = req.body

    const newCloth = new WardrobeModel({
      clothName,
      category,
      color,
      brand,
      image: req.file ? req.file.filename : null,
      userId: req.userId  
    })

    await newCloth.save()

    res.status(200).json({
      message: "Cloth added successfully",
      data: newCloth
    })

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    })
  }
}

// Get only logged in user's clothes
exports.getMyClothes = async (req, res) => {
  try {
    const clothes = await WardrobeModel.find({ userId: req.userId })

    res.status(200).json({
      message: "Clothes fetched successfully",
      data: clothes
    })

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    })
  }
}

// Mark cloth for selling (moves to marketplace)
exports.sellCloth = async (req, res) => {
  try {
    const { clothId, price } = req.body

    const cloth = await WardrobeModel.findOne({ 
      _id: clothId, 
      userId: req.userId  
    })

    if (!cloth) {
      return res.status(404).json({ message: "Cloth not found" })
    }

    cloth.isForSale = true
    cloth.price = price

    await cloth.save()

    res.status(200).json({
      message: "Cloth listed for sale",
      data: cloth
    })

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    })
  }
}

// Get all clothes for marketplace (all users)
exports.getMarketplace = async (req, res) => {
  try {
  
    const clothes = await WardrobeModel.find({ 
      isForSale: true  
    })

    res.status(200).json({
      message: "Marketplace fetched successfully",
      data: clothes
    })

  } catch (error) {
    res.status(500).json({ 
      message: "Server error", 
      error: error.message 
    })
  }
}


// Buy Cloth
exports.buyCloth = async (req, res) => {
  try {
    let buyerMail = req.userMail
    let id = req.params.id 

    console.log("cloth id:", id) 
    // Update cloth with buyer email
    let clothDetails = await WardrobeModel.findByIdAndUpdate(
      { _id: id },
      { buyerMail },
      { new: true }
    )

    let line_items = [
      {
        price_data: {
          currency: 'inr',
          product_data: {
            name: clothDetails.clothName,
            description: `${clothDetails.category} - ${clothDetails.brand}`,
            metadata: {
              clothName: clothDetails.clothName,
              clothId: id,
              price: clothDetails.price,
              buyerMail: buyerMail
            }
          },
          unit_amount: Math.round(clothDetails.price * 100)  
        },
        quantity: 1
      }
    ]
let session = await stripe.checkout.sessions.create({
  payment_method_types: ["card"],
  line_items,
  mode: 'payment',

  success_url: `http://localhost:5173/payment-success?clothId=${id}`,
  cancel_url: `http://localhost:5173/marketplace`,
})


res.status(200).json({
  message: "Session created",
  url: session.url, 
  id: session.id
}) 

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
}

// Get seller's listed clothes
exports.getSellerClothes = async (req, res) => {
  try {
    let userMail = req.userMail
    let clothData = await WardrobeModel.find({ sellerMail: userMail })
    res.status(200).json(clothData)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "something went wrong in the server" })
  }
}

// Get buyer's purchased clothes
exports.getBuyerClothes = async (req, res) => {
  try {
    let userMail = req.userMail
    let clothData = await WardrobeModel.find({ buyerMail: userMail })
    res.status(200).json(clothData)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "something went wrong in the server" })
  }
}

exports.markAsSold = async (req, res) => {
  try {
    const { clothId } = req.params

    await WardrobeModel.findByIdAndUpdate(
      clothId,
      { 
        isForSale: false,  
        isSold: true       
      },
      { new: true }
    )

    res.status(200).json({ message: "Cloth marked as sold" })

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message })
  }
}