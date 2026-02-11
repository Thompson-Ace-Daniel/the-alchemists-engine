import Element from "../models/elementModel.js";
import Number from "../models/numberModel.js";
import Polyatomic from "../models/polyatomicsModel.js";

const data = async () => {
  const elements = await Element.find();
  const numbers = await Number.find();
  const polyatomics = await Polyatomic;

  const data = [elements, numbers, polyatomics];
  return data;
};

export { data };
