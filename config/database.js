const mongoose = require("mongoose");

require("dotenv").config();

const connectWithDb = () => {
  mongoose
    .connect(process.env.DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(console.log("DB connected successfully."))
    .catch((err) => {
      console.log("Couldn't connect DB successfully.");
      console.log(err);
      process.exit(1);  
    });
};
module.exports = connectWithDb;
