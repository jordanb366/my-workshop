const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in .env file");
    }

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("\n✅ MongoDB Connected Successfully");
    console.log(`📍 Connected to: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}\n`);

    return conn;
  } catch (error) {
    console.error("\n❌ MongoDB Connection Error");
    console.error(`📛 ${error.message}\n`);
    process.exit(1);
  }
};

module.exports = connectDB;
