const natureBtn = document.querySelector(".nature-selection-btn");
const whitenoiseBtn = document.querySelector(".white-noise-selection-btn");
const resetButton = document.querySelector(".reset-btn");
const volumeButton = document.querySelector(".adjust-volume-btn");
const volumeControls = document.querySelector("#volume-controls");
const displaySongOptionsDiv = document.querySelector("#display-options-container");


const firstSoundOption = document.getElementById("select-sound-one");
const secondSoundOption = document.getElementById("select-sound-two");
const thirdSoundOption = document.getElementById("select-sound-three");
const fourthSoundOption = document.getElementById("select-sound-four");

const springRainAudio = document.getElementById("nature-sound-option-one");
const fireAudio = document.getElementById("nature-sound-option-two");
const thunderAudio = document.getElementById("nature-sound-option-three");
const cricketsAudio = document.getElementById("nature-sound-option-four");

const whiteNoiseAudio = document.getElementById("noise-option-one");
const pinkNoise = document.getElementById("noise-option-two");

const volumeSliderOne = document.getElementById("volume-slider-one");
const volumeSliderTwo = document.getElementById("volume-slider-two");
const volumeSliderThree = document.getElementById("volume-slider-three");
const volumeSliderFour = document.getElementById("volume-slider-four");





natureBtn.addEventListener("click",()=> {
    firstSoundOption.style.display = "grid";
    secondSoundOption.style.display = "grid";
    thirdSoundOption.style.display = "grid";
    fourthSoundOption.style.display = "grid";
    displaySongOptionsDiv.style.display = "grid";

    firstSoundOption.innerText = "LIGHT RAIN";
    secondSoundOption.innerText = "CRACKLING FIRE";

    firstSoundOption.addEventListener("click",()=>{
        springRainAudio.play();
    });
    secondSoundOption.addEventListener("click",()=>{
        fireAudio.play();
    });
    thirdSoundOption.addEventListener("click",()=>{
        thunderAudio.play();
    });
    fourthSoundOption.addEventListener("click",()=>{
    cricketsAudio.play();
    });
    volumeSliderOne.addEventListener("input",()=>{
        springRainAudio.volume = volumeSliderOne.value;
    });
    volumeSliderTwo.addEventListener("input",()=>{
        fireAudio.volume = volumeSliderTwo.value;
    });
    volumeSliderThree.addEventListener("input",()=>{
        thunderAudio.volume = volumeSliderThree.value;
    });
    volumeSliderFour.addEventListener("input",()=>{
        cricketsAudio.volume = volumeSliderFour.value;
    });
volumeSliderOne.style.display = "grid";
volumeSliderTwo.style.display = "grid";
volumeSliderThree.style.display = "grid";
volumeSliderFour.style.display = "grid";
});

whitenoiseBtn.addEventListener("click",()=>{
    firstSoundOption.style.display = "grid";
    secondSoundOption.style.display = "grid";
    thirdSoundOption.style.display = "none";
    fourthSoundOption.style.display = "none";
    displaySongOptionsDiv.style.display ="grid";

    firstSoundOption.innerText = "WHITE NOISE";
    secondSoundOption.innerText = "PINK NOISE";

    firstSoundOption.addEventListener("click",()=>{
        whiteNoiseAudio.play();
    });
    secondSoundOption.addEventListener("click",()=>{
        pinkNoise.play();
    });
    volumeSliderThree.style.display = "none";
    volumeSliderFour.style.display = "none";

    volumeSliderOne.addEventListener("input",()=>{
        whiteNoiseAudio.volume = volumeSliderOne.value;
    })
    volumeSliderTwo.addEventListener("input",()=>{
        pinkNoise.volume = volumeSliderTwo.value;
    });
    springRainAudio.pause();
fireAudio.pause();
thunderAudio.pause();
cricketsAudio.pause();
});

volumeButton.addEventListener("click",()=>{
volumeControls.style.display = "grid";
})

resetButton.addEventListener("click",()=>{
    firstSoundOption.style.display = "none";
    secondSoundOption.style.display = "none";
    thirdSoundOption.style.display = "none";
    fourthSoundOption.style.display = "none";
    volumeControls.style.display = "none";
displaySongOptionsDiv.style.display = "none";
springRainAudio.pause();
fireAudio.pause();
thunderAudio.pause();
cricketsAudio.pause();
whiteNoiseAudio.pause();
pinkNoise.pause();
});




