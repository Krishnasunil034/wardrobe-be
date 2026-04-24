const jwt = require("jsonwebtoken");

const JWTMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];

    if (!token) {
      return res.status(400).json({ message: "Token is missing" });
    }

    const decoded = jwt.verify(token, process.env.jwtSecret);

    req.userMail = decoded.email;   
    req.userId = decoded.userId;    

    next();

  } catch (error) {
    console.log(error); 
    res.status(401).json({ message: "Invalid token, please login again!" });
  }
};

module.exports = JWTMiddleware;