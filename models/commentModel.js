//import mongoose
const mongoose = require("mongoose");

//Route handler
const commentSchema = new mongoose.Schema({
  post: {
    type: mongoose.Schema.Types.ObjectId, //Refers to id of another schema object
    ref: "Post", //Reference to the post model
  },
  user: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
});

//Export
module.exports = mongoose.model("Comment", commentSchema);
