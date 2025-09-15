function checkCondition(condition, callback) {
  setTimeout(() => {
    if (condition) {
      callback("Điều kiện đúng");
    } else {
      callback("Điều kiện sai");
    }
  }, 1000);
}

checkCondition(true, (msg) => {
  console.log(msg); 
});

checkCondition(false, (msg) => {
  console.log(msg); 
});