const express = require("express");
const router = express.Router();
const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// CRUD routes
router.post("/", createUser);       // Create user
router.get("/", getUsers);          // Get all users
router.get("/:id", getUserById);    // Get single user
router.put("/:id", updateUser);     // Update user
router.delete("/:id", deleteUser);  // Delete user

module.exports = router;
