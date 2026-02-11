import mongoose from "mongoose";

const elementsSchema = new mongoose.Schema(
  {
    element: {
      type: String,
      unique: true,
      trim: true,
      required: true,
      lowercase: true,
    },
    symbol: {
      type: String,
      unique: true,
      trim: true,
      required: true,
    },
    atomicNo: {
      type: Number,
      unique: true,
      required: true,
    },
    atomicMass: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    electronegativity: {
      type: mongoose.Schema.Types.Decimal128,
      default: null,
    },
    anionSuffix: {
      type: String,
      trim: true,
      default: null,
    },
    oxoanion: {
      type: String,
      trim: true,
      default: null,
    },
    acidicName: {
      type: String,
      trim: true,
      default: null,
    },
    commonValence: {
      type: [Number],
      required: true,
    },
  },
  { collection: "elementSystem" },
);

const Element = mongoose.model("elementSystem", elementsSchema);

export default Element;
