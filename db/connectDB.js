import mongoose from "mongoose";

export const connectDB = async (DATABASE_URL) => {
  try {
    await mongoose.connect(DATABASE_URL);
    console.log("Database Connected...");
  } catch (err) {
    console.error("Database Connection Error: ", err.message);
    process.exit(1);
  }
};
