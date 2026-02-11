import Element from "../models/elementModel.js";

const fetchElement = async (req, res) => {
  try {
    const elements = await Element.find();
    res.status(200).json(elements);
    // if (!res.ok) throw new Error(`Network Error: ${res.error}`);
  } catch (err) {
    console.error("COULDN'T FETCH ELEMENTS INFO", err.message);
    res.status(500).json({ Error: "COULDN'T FETCH ELEMENTS INFO" });
    process.exit(1);
  }
};

export { fetchElement };
