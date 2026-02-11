import { separateInput } from "./separateLogic.js";
import { data } from "./getData.js";

const nameSketch = async (value) => {
  const individualSymbols = await separateInput(value);
  const polyData = await data();
  const polyatomics = polyData[2];
  const restructuredArr = [];

  if (typeof individualSymbols === "object") {
    restructuredArr.push(individualSymbols[0]);

    if (individualSymbols[1].match(/\d/)) {
      restructuredArr.push(individualSymbols[1]);
      let radical = "";
      for (let i = 2; i < individualSymbols.length; i++) {
        radical += individualSymbols[i];
      }
      restructuredArr.push(radical);
    } else if (!individualSymbols[1].match(/\d/)) {
      let radical = "";
      for (let i = 1; i < individualSymbols.length; i++) {
        radical += individualSymbols[i];
      }
      restructuredArr.push(radical);
    }
  } else {
    restructuredArr.push(individualSymbols);
  }

  return [restructuredArr, individualSymbols];
};

export { nameSketch };
