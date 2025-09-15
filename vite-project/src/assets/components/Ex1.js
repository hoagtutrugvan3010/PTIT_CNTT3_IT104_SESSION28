function calculate(a,b,callbackFn) {
    let result = a+b;
    callbackFn(result);
}

// định nghĩa hàm callbackFunction để hiển thị kết quả
function callbackFn(print) {
    console.log(`kết quả: ${print}`);
}
calculate(4,5,callbackFn);