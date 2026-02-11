import mongoose from "mongoose";

const polyatomicsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    formula: {
      type: String,
      required: true,
      trim: true,
    },
    charge: {
      type: Number,
      required: true,
    },
  },
  {
    collection: "polyatomics",
  },
);

const Polyatomic = mongoose.model("polyatomics", polyatomicsSchema);

export default Polyatomic;
