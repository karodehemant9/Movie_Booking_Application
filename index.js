const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  return res.json({
    success: true,
    message: "Welcome to Movie Booking Application",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  try {
    let mongooseConnection = await mongoose.connect(process.env.DB_URL);
    if (mongooseConnection) {
      console.log("Connected to MongoDB");
    }
  } catch (err) {
    console.log("Error connecting to MongoDB", err);
  }
});
