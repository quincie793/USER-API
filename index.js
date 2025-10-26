import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();
app.use(express.json());

// ✅ Create a new user
app.post("/users", async (req, res) => {
  try {
    const { firstName, lastName, email, age } = req.body;
    const user = await prisma.user.create({
      data: { firstName, lastName, email, age },
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Get all users
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// ✅ Get a user by ID
app.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// ✅ Update a user
app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, email, age } = req.body;
  try {
    const updatedUser = await prisma.user.update({
      where: { id },
      data: { firstName, lastName, email, age },
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Delete a user
app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({ where: { id } });
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Start the server
app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
