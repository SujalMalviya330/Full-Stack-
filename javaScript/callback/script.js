//calback

// function greet(calback){
  
// }

// function sum(a,b){
//     console.log(a+b);
// }function calculate(a,b,sum){
//     sum(a,b);
// };
// calculate(2,3,sum);

// function sum(a,b){
//     console.log(`sum of two number : ${a+b}`);
// }

// function calculate(a,b,callback){
//     console.log("Start calculation");

//     callback(a,b);

//     console.log("Finish Calculation");   
// }

// calculate(2,5,sum);

//project

function check(){
    const firstNo = Number(document.getElementById("first").value);
    const secondNo = Number(document.getElementById("second").value);

    // const inputFirst = firstNo.value.trim();
    // const inputsecond = secondNo.value.trim();

    // let sun = firstNo+secondNo;
     
    // document.getElementById("ans").innerText= sun;
    
    //Add
    function sum(a,b){
        let sun = a+b;
        document.getElementById("ans").innerText= `your calculated value is : ${sun}`;
    }

    //subtract
     function subtract(a,b){
        let sun = a*b;
        document.getElementById("ans").innerText= `your calculated value is : ${sun}`;
    }

    //divied
    function divied(a,b){
        let sun = a/b;
        document.getElementById("ans").innerText= `your calculated value is : ${sun}`;
    }

    //multiply
    function multiply(a,b){
        let sun = a*b;
        document.getElementById("ans").innerText= `your calculated value is : ${sun}`;
    }

    function calculate(a,b,callback){
        callback(a,b);
        
    }

    

    const OP = document.getElementById("operation").value.trim();
    if(OP=="add"){
        calculate(firstNo,secondNo,sum);
    }
    if(OP=="subtract"){
        calculate(firstNo,secondNo,subtract);
    }
    if(OP=="divied"){
        calculate(firstNo,secondNo,divied);
    }
    if(OP=="multiply"){
        calculate(firstNo,secondNo,multiply);
    }
    if(OP == "") {
        alert("please enter which type of operation are perform");
    } 
    
    
}