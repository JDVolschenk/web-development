const  passwordGeneratedDiv = document.getElementById("passwordGenerator");
const generatePasswordBtn = document.getElementById("generatePassword");
const copyButton = document.getElementById("copy");
const resetButton = document.getElementById("reset");

function generateRandomChars (length) {
    const characters = "qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM~`!@#$%^&*()_+=-1234567890[]{};':,.<>/?";
    let result = "";
  for(let i = 0;i<length;i++){
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  } return result ;
}; 

generatePasswordBtn.addEventListener("click", function () {
    passwordGeneratedDiv.value = generateRandomChars(12);
});     

copyButton.addEventListener("click",()=> {
  passwordGeneratedDiv.select();
  navigator.clipboard.writeText(passwordGeneratedDiv.value);
  alert("Copied!");
});

resetButton.addEventListener("click",()=> {
   passwordGeneratedDiv.value = "";
});