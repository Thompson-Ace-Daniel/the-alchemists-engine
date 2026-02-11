import Number from "../models/numberModel.js";

const fetchNumber = async (req, res) => {
  try {
    const numbers = await Number.find();
    res.status(200).json(numbers);
    // if (!res.ok) throw new Error(`Network Error: ${res.error}`);
  } catch (err) {
    console.error("COULDN'T FETCH NUMBER INFO", err.message);
    res.status(500).json({ Error: "COULDN'T FETCH NUMBERS INFO" });
    process.exit(1)
  }
};

export { fetchNumber };
