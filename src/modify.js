const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter((user) => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  const product = nums.reduce((acc, currVal) => acc * currVal, 1);
  return product / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
