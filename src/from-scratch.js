// find
const getUserById = (users, id) => {
  return users.find((user) => user.id === id);
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === 'apple');
};

// reduce
const getSquaredTotal = (nums) => {
  return nums.reduce((sum, currentVal) => {
    return sum + currentVal * currentVal;
  }, 0);
};

// every
const hasOnlyEvenNumbers = (nums) => {
  if (nums.length === 0) return false;
  return nums.every((num) => num % 2 === 0);
};

// some
const anyGreaterThan10 = (nums) => {
  return nums.some((num) => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (nums) => {
  return nums.map((num) => Math.round(num));
};

const onlyStrings = (vals) => {
  return vals.filter((val) => typeof val === 'string');
};

const stringsToLength = (vals) => {
  return vals.map((val) => val.length);
};

const totalGreaterThanGiven = (arr, num) => {
  return arr.reduce((sum, nums) => sum + nums, 0) > num;
};

const numberOfLongWords = (words) => words.filter((word) => word.length > 4).length;

const numberOfCharacters = (char) => { // this question gave me a really hard time, used AI on assistance to complete.
  return char.split('').reduce((acc, str) => {
    acc[str] = (acc[str] || 0) + 1;
    return acc;
  }, {});
};

const removeJerkFromCompany = () => { };

const chosenCoordinates = (coords, nums) => {
  return coords.find((coord) => coord[0] + coord[1] === nums);
};

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort();
};

const sortNumbers = (nums) => {
  return [...nums].sort((a, b) => a - b);
};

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
