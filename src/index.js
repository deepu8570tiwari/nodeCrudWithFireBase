const express = require("express");
const cors = require("cors");
const { db } = require("./configs/database");
const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes");

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use("/app/v1/users", userRoutes);

// Start server
app.listen(process.env.NODE_PORT, async () => {
  console.log(` Server is running on port ${process.env.NODE_PORT}`);
  try {
    // Simple Firestore connection check
    await db.listCollections();
    console.log(" Firebase connected successfully!");
  } catch (error) {
    console.error(" Firebase connection failed:", error.message);
  }
});
