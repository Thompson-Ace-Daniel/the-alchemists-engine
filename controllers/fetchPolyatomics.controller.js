import Polyatomic from "../models/polyatomicsModel.js";

const fetchPolyatomics = async (req, res) => {
  try {
    const polyatomics = await Polyatomic.find();
    res.status(200).json(polyatomics);
  } catch (err) {
    console.error("COULDN'T FETCH POLYATOMICS", err.message);
    res.status.json({ error: "FETCH ERROR AT POLYATOMICS" });
    process.exit(1);
  }
};

export { fetchPolyatomics };
