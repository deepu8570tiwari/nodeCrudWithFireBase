const { db } = require("../configs/database"); // adjust path if needed

// CREATE - Add a new user
const createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
      return res.status(400).json({ message: "Name, email, and age are required" });
    }

    const docRef = await db.collection("users").add({
      name,
      email,
      age,
      createdAt: new Date(),
    });

    console.log("User created with ID:", docRef.id);
    return res.status(201).json({ message: "User created successfully", id: docRef.id });
  } catch (error) {
    console.error("Error creating user:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// READ - Get all users
const getUsers = async (req, res) => {
  try {
    const snapshot = await db.collection("users").get();

    if (snapshot.empty) {
      return res.status(200).json({ message: "No users found", data: [] });
    }
    const users = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json({ data: users });
  } catch (error) {
    console.error("❌ Error fetching users:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// READ - Get single user by ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await db.collection("users").doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error("Error fetching user:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// UPDATE - Update user by ID
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;

    const userRef = db.collection("users").doc(id);
    const doc = await userRef.get();

    if (!doc.exists) {
      return res.status(404).json({ message: "User not found" });
    }

    await userRef.update({
      ...(name && { name }),
      ...(email && { email }),
      ...(age && { age }),
      updatedAt: new Date(),
    });

    return res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    console.error(" Error updating user:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// DELETE - Remove user by ID
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const userRef = db.collection("users").doc(id);
    const doc = await userRef.get();

    if (!doc.exists) {
      return res.status(404).json({ message: "User not found" });
    }

    await userRef.delete();
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(" Error deleting user:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
