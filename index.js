const express = require("express");
const app = express();

//Using dotenv for configuration
require("dotenv").config();

//Defining port number
const PORT = process.env.PORT || 3000;

//Adding middleware for parsing
app.use(express.json());

//Importing route file
const blog = require("./routes/blog");

//Mounting file route
app.use("/api/v1", blog);

//Importing connectWithDB function and then calling it
const connectWithDb = require("./config/database");
connectWithDb();

//Activating port location
app.listen(PORT, () => {
  console.log(`App started at port  number ${PORT}`);
});

app.get("/", (req, res) => {
  res.send(`<h1>This is my homepage.</h1>`);
});
 