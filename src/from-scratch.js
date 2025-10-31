// find
const getUserById = (users, id) => {
  return users.find(user => user.id === id)
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex(food => food.name === "apple")
};

// reduce
const getSquaredTotal = (sum, numbers) => {
  numbers.reduce(number => number * number)


};
console.log(getSquaredTotal([1, 2, 3]));

// every
const hasOnlyEvenNumbers = () => {

};

// some
const anyGreaterThan10 = () => { };

// Use your judgement to decide which array method to use!
const roundAll = () => { };

const onlyStrings = () => { };

const stringsToLength = () => { };

const totalGreaterThanGiven = () => { };

const numberOfLongWords = () => { };

const numberOfCharacters = () => { };

const removeJerkFromCompany = () => { };

const chosenCoordinates = () => { };

// Sorting Functions
const sortWords = () => { };

const sortNumbers = () => { };

const sortNumbersBetter = () => { };

const sortUsersByOrder = () => { };

const sortUsersByName = () => { };

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
