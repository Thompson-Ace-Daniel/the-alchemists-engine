import mongoose from "mongoose";

const numbersSchema = new mongoose.Schema(
  {
    value: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
    roman: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    prefix: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
  },
  { timestamps: true, collection: "numberSystem" },
);

const Numbers = mongoose.model("numberSystem", numbersSchema);

export default Numbers;
