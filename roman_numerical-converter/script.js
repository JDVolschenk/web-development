const number = document.getElementById("number");
const convertBtn = document.getElementById("convert-btn");
const output = document.getElementById("output");

convertBtn.addEventListener("click", () => {
    let num = number.value.trim();

    if (num === "") {
        output.innerText = "Please enter a valid number";
        return;
    }
    

    
    const numValue = parseInt(num);
    const negativeNumbers = -numValue;
    
    if (isNaN(numValue) || numValue <= 0) {
        output.innerText = "Please enter a number greater than or equal to 1";
        return;
    }
    
    if (numValue >= 4000) {
        output.innerText = "Please enter a number less than or equal to 3999";
        return;
    }

    
    const romanNumeral = convertToRoman(numValue);
    output.innerText = romanNumeral;
});

function convertToRoman (number) {
  let result = "";

  while(number>=1000){
    result+="M";
    number-=1000;
  }
//Hundreds//
  if(number >= 900){result += "CM"; number -= 900;}
  if(number >= 500){result += "D"; number -= 500;}
  if(number >= 400){result += "CD"; number -= 400;}
  while(number >= 100){result += "C"; number -= 100;}

//Tens//
if(number >= 90){result += "XC"; number -= 90;}
if(number >= 50){result += "L"; number -= 50;}
if(number >= 40){result += "XL"; number -= 40;}
while(number >= 10) { result += "X"; number -= 10;}

//Ones//
if(number >= 9){ result += "IX";number -= 9;}
if(number >= 5){ result+= "V"; number -= 5;}
if(number >= 4){ result += "IV"; number -= 4;}
 while(number >= 1){ result += "I"; number -= 1;}

  
return result;
}

