//Synchronous

console.log("Synchonous---");
console.log("first");
console.log("second");
console.log("Third");


//Asynchronous

console.log("Asynchronous---");
console.log("first");
setTimeout(function(){
    console.log("second");
},5000);
console.log("third");






