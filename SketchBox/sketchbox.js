let gridItems = document.getElementById('grid-container');
let rainbowHover = false;

gridItems.addEventListener('mouseover',(e)=> {
    if (e.target.classList.contains('grid-items')) {
        if (rainbowHover) {
            e.target.style.backgroundColor = getRandomColor();
        } else {
            e.target.style.backgroundColor = "#ffffff"
        }
    }
});
      gridItems.addEventListener('mouseout',(e)=> {
        if (e.target.classList.contains('grid-items') && (rainbowHover===false)) {
            e.target.style.backgroundColor = "#ADEED9";
        }
      });

      let buttonOne = document.querySelector("#button1");
buttonOne.addEventListener('click',function (){
   const items = document.querySelectorAll('.grid-items');
   items.forEach(item => {
    item.style.backgroundColor = "#722323";
   }); rainbowHover = false;
});
let buttonTwo = document.querySelector("#button2");
buttonTwo.addEventListener('click',function (){
    const itemsTwo = document.querySelectorAll(".grid-items");
    itemsTwo.forEach(item => {
        item.style.backgroundColor = "#FFB823";
    }); rainbowHover = false;
});
let buttonThree = document.querySelector("#button3");
buttonThree.addEventListener('click', function (){
    const itemsThree = document.querySelectorAll(".grid-items");
    itemsThree.forEach(item => {
        item.style.backgroundColor = "#000000";
    }); rainbowHover = false;
});
let buttonFour = document.querySelector("#button4");
buttonFour.addEventListener('click',function (){
    const itemsFour = document.querySelectorAll(".grid-items");
    itemsFour.forEach(item => {
        item.style.backgroundColor = "#EA2F14";
    }); rainbowHover = false;
});
let buttonFive = document.querySelector("#button5");
buttonFive.addEventListener('click',function (){
    rainbowHover = true;
    });

    let clearButton = document.querySelector("#clearButton");
    clearButton.addEventListener('click',function (){
        const items = document.querySelectorAll(".grid-items");
        items.forEach(item => {
            item.style.backgroundColor = "#ffffff";
        })
    });
    
   
    function getRandomColor (){
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random()* 256);
        const b = Math.floor(Math.random()* 256);
        return `rgb(${r},${g},${b})`;
     };
