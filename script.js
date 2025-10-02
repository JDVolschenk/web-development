const inputField = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const resultDiv = document.getElementById("results-div");

const checkNumberValidation = (str) => {
  const numberRegex = /[+-]?(?:\d{1,3}(?:[,.\s]\d{3})*(?:[.,]\d+)?|\d+(?:[.,]\d+)?)/g;
  return numberRegex.test(str);
}




checkBtn.addEventListener("click",()=>{
  resultDiv.style.display = "flex";
checkNumberValidation(inputField.value) ? resultDiv.textContent = `Valid number: ${inputField.value}` : resultDiv.textContent = `
Invalid number: ${inputField.value}`;
if(inputField.value === ""){
  alert("Please provide a phone number");
}
});



clearBtn.addEventListener("click",()=>{
  resultDiv.innerHTML = "";
});

