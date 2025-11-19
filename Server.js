const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = 1268;

// Middleware
app.use(cors());
app.use(express.json()); ;

// MongoDB connection
mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("Connected to MongoDB Atlas"))
.catch((err) => console.log(" MongoDB connection error:", err));

// Schema
const userSchema = new mongoose.Schema({
  Name: String,
  Phone: Number,
  Email: String,
  Subject: String,
  Message: String
});

const collection = mongoose.model("Userdata", userSchema);

// Routes
app.post("/contact", async (req, res) => {
  try {
    const { Name, Phone, Email, Subject, Message } = req.body;

    await collection.create({ Name, Phone, Email, Subject, Message });
    res.status(200).send("Message saved successfully!");
  } catch (err) {
    console.error("Error:", err);
    res.status(500).send("Error saving message");
  }
});

// Start server
app.listen(port, () => console.log(` Server running on port ${port}`));
