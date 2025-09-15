function displayNumbers(callback, delay) {
  let num = 1;

  setInterval(() => {
    callback(num);
    num++;
  }, delay);
}

displayNumbers((n) => {
  console.log(n);
}, 1000);