import { nameSketch } from "../utils/nameSketching.js";

const calculateElements = async (req, res) => {
  try {
    const input = req.body.input;

    if (typeof input !== "string") {
      res.status(400).json({ error: "Input must be a string" });
    } else {
      const output = await nameSketch(input);
      res.status(200).json({ name: output, date: Date.now() });
    }
  } catch (err) {
    res.json(500).json({ error: "COULDN'T SEPATATE ELEMENTS" });
    console.error("COULDN'T SEPATATE ELEMENTS", err.message);
  }
};

export { calculateElements };
