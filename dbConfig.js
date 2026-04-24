const mongoose = require("mongoose");

mongoose
  .connect(process.env.connecionString)
  .then(() => {
    console.log("successfully connected to mongodb");
  })
  .catch((err) => {
    console.log(err);
  });
