const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  userId: String,
  candidateId: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Vote", voteSchema);