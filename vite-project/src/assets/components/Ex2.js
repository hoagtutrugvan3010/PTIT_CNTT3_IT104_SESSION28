function delayedCallback(callback,number){
    setTimeout(()=>{
        callback();
    }, number);
}

function callbackFn(){
    console.log("Học bất đồng bộ trong js");
}
delayedCallback(callbackFn, 3000);