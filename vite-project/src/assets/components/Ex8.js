function myFilter(arr, searchValue, callback) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], searchValue, arr)) {
      result.push(arr[i]);
    }
  }

  return result;
}

const numbers = [1, 2, 2, 3, 4, 5, 6];

const found1 = myFilter(numbers, 2, (element, value) => element === value);
console.log(found1); 

const found2 = myFilter(numbers, 10, (element, value) => element === value);
console.log(found2); 