const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const Word = require("./models/word");
const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// Create word
app.get("/", (req, res) => {
  res.send("Hello Hamza");
});

app.post("/details", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const newName = new Word({ name });
    await newName.save();
    res.status(201).json({ message: "Name added successfully", data: newName });
  } catch (e) {
    res.status(500).json({ message: "Server error", e });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
