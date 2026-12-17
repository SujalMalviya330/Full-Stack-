const ageInput = document.getElementById("studentAge");
const checkButton = document.getElementById("checkAge");

checkButton.addEventListener("click", 
    function () {
        const age = Number(ageInput.value);

        if(age >= 16 && age <= 60){
            console.log("age is valid.");
        }else{
            console.log("age is outside the range.");
        }
    }
);

// Quantity

const quantityInput = document.getElementById("quantity");

quantityInput.addEventListener("input", 
    function () {
        // const Quantity = (quantityInput.value);

        // if(Quantity<=1 || Quantity>=10){
        //     console.log("Quantity is within the range.");            
        // }else{
        //     console.log("Quantity is outside the range.");
        // }
        if(quantityInput.checkValidity()){
            console.log("Valide quantity.");
            
        }else{
            console.log("Invalide quantity.");
            quantityInput.reportValidity();
        }  
    }
);

// Userinput

const usernameInput = document.getElementById("username");

usernameInput.addEventListener("input", 
    function () {
        const Username = usernameInput.value;

        if(Username.length >= 3 && Username.length <= 12){
            console.log("Username length is valid.");
        } else{
            console.log("Username length is outside the allowed range");
        }
    }
);


// Assingment 2---------------------

// const marksInput = document.getElementById("studentMarks");
// const studentAttendance = document.getElementById("attendance");
// const form = document.getElementById("scoreForm");

// form.addEventListener("click")

function checkForm(){
    const form = document.getElementById("scoreForm");
    const result =  form.checkValidity();
    console.log(result);
    
}
const codeInput = document.getElementById("code");

codeInput.addEventListener("input", 
    function () {
        const codeL  = codeInput.value.length;
        
        if(codeL < 4){
            
            codeInput.setCustomValidity("The code must be contain 4 characters");
            
        }else{
            
            codeInput.setCustomValidity("");
            
        }
        console.log("Validity", codeInput.checkValidity());
        

    }
)