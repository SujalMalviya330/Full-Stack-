// const From1  = document.getElementById("from1");

// From1.addEventListener("submit", (e) =>{
//     e.preventDefault();
//     const formData = new FormData(From1);
// //      if (FormData.get("input")==="@") {
// //     document.getElementById("inputError").innerText =
// //       "input Must Contain error";
// //   }
//     const nm = formData.get("fullName");

//     let isValid = true;
  

//     for(var i=0 ; i<nm.length ; i++){
//         if((nm.charAt(i)>="A" && nm.charAt(i)<="Z") || (nm.charAt(i)>="a" && nm.charAt(i)<="z") || nm.charAt(i)===" "){
//             isValid=true;
//         }
//         else{
//             isValid=false;
//             break;
//         }
//     }
//     console.log(isValid ? "Valid" : "InValide");
// })


const jsonData = {
  title: "MyPhone 17",
  description: "very good phone is deep beetroot Color",
  button1: "₹25000",
  button2: "buynow",
};

const dataReadyToStore = JSON.stringify(jsonData);

localStorage.setItem("myNewData", dataReadyToStore);
localStorage.setItem("myName", "Raj Vardhan");
localStorage.setItem("Your Name", "Prince Patel");

const getLSData = localStorage.getItem("myName");

localStorage.removeItem("Your Name");

// document
//   .querySelector("body")
//   .appendChild((document.createElement("div").innerText = getLSData));

// part 2

const DIV = document.createElement("div");
DIV.innerText = getLSData;

const BODY = document.querySelector("body");
BODY.appendChild(DIV);

function PasswordVisibility() {
  const IN = document.getElementById("myPassword");
  const BN = document.getElementById("PasswordControl");

  if (BN.innerHTML === `<i class="bi bi-eye"></i>`) {
    IN.type = "text";
    BN.innerHTML = `<i class="bi bi-eye-slash"></i>`;
  } else {
    IN.type = "password";
    BN.innerHTML = `<i class="bi bi-eye"></i>`;
  }
}