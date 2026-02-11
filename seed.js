const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./models/User");

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Optional: Create demo admin user (for testing purposes only)
    const adminExists = await User.findOne({ email: "admin@example.com" });
    if (!adminExists) {
      const hash = await bcrypt.hash("admin123", 10);
      await User.create({
        username: "admin",
        email: "admin@example.com",
        password: hash,
        role: "admin"
      });
      console.log("✅ Demo admin created: admin@example.com / admin123");
    }

    await mongoose.disconnect();
    console.log("✅ Seeding complete. You can register regular users through the frontend.");
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

seed();
