import Polyatomic from "../models/polyatomicsModel.js";

const separateInput = async (value) => {
  const findPolyMatch = async () => {
    const finder = await Polyatomic.find({ formula: value });
    if (finder.length === 0) return null;
    return finder[0].formula;
  };

  const findElMatch = async () => {
    const finder = await Polyatomic.find({ symbol: value });
    if (finder.length === 0) return null;
    return finder[0].symbol;
  };

  const polyMatch = await findPolyMatch();
  const elMatch = await findElMatch();

  if (polyMatch === null && elMatch === null) {
    const regex = /[A-Z][a-z]?|\d+/g;
    const separated = value.match(regex);
    return separated;
  } else if (polyMatch !== null) return polyMatch;
  else if (elMatch !== null) return elMatch;
  else return null;
};

export { separateInput };
