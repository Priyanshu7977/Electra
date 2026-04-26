const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/electra")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Models
const User = require("./models/User");
const Vote = require("./models/Vote");

// LOGIN API
app.post("/login", async (req, res) => {
  const { email } = req.body;

  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ email });
  }

  res.json(user);
});

// VOTE API
app.post("/vote", async (req, res) => {
  const { email, candidateId } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.hasVoted) {
    return res.status(400).json({ message: "Already voted" });
  }

  await Vote.create({
    userId: user._id,
    candidateId
  });

  user.hasVoted = true;
  await user.save();

  res.json({ message: "Vote recorded successfully" });
});

// RESULTS API
app.get("/results", async (req, res) => {
  const votes = await Vote.find();

  let result = {};

  votes.forEach(v => {
    result[v.candidateId] = (result[v.candidateId] || 0) + 1;
  });

  res.json(result);
});

app.listen(5000, () => console.log("Server running on port 5000"));