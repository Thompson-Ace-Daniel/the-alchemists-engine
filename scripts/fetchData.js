class FetchData {
  constructor() {
    this.dataNum = null;
    this.dataEl = null;
  }

  async fetchElements() {
    try {
      const response = await fetch("./../data/elementSystem.json");
      if (!response.ok) throw new Error("Network response was not ok");

      this.dataEl = await response.json();
      return this.dataEl;
    } catch (err) {
      console.error("Element Error: ", err.message);
    }
  }

  async fetchNumbers() {
    try {
      const response = await fetch("../data/numberSystem.json");
      if (!response.ok) throw new Error("Network response was not ok");

      this.dataNum = await response.json();
      return this.dataNum;
    } catch (err) {
      console.error("Number System Error: ", err.message);
    }
  }
}

const fetchData = new FetchData();

const fetchEls = fetchData.fetchElements();
const fetchNums = fetchData.fetchNumbers();

export { fetchEls, fetchNums };
