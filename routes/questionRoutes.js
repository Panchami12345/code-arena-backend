const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// Add a question (for now, manual testing)
router.post("/add", async (req, res) => {
  try {
    const question = new Question(req.body);
    await question.save();
    res.status(201).json({ message: "Question added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get one random question
router.get("/random", async (req, res) => {
  try {
    const count = await Question.countDocuments();
    const random = Math.floor(Math.random() * count);
    const question = await Question.findOne().skip(random);
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;