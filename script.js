const questionOne = document.querySelectorAll('input[type="radio"][name="q1"]');
const questionTwo = document.querySelectorAll('input[type="radio"][name="q2"]');
const questionThree = document.querySelectorAll('input[type="radio"][name="q3"]');
const questionFour = document.querySelectorAll('input[type="radio"][name="q4"]');
const questionFive = document.querySelectorAll('input[type="radio"][name="q5"]');
const questionSix = document.querySelectorAll('input[type="radio"][name="q6"]');
const questionSeven = document.querySelectorAll('input[type="radio"][name="q7"]');
const questionEight = document.querySelectorAll('input[type="radio"][name="q8"]');

function getCheckedValue (question) {
    for(const radio of question){
        if(radio.checked){
            return radio.value;
        } 
};          return "";
}
const result = document.getElementById("user-personality-indicator");
const submit = document.getElementById("submit");

const getPersonalityType = (a1,a2,a3,a4,a5,a6,a7,a8) => {
    let personality = "";
    
    if(a1 === "extraversion" || a2 === "extraversion"){
        personality += "E";
    } else{
        personality += "I";};

    if(a3 === "sensing" || a4 === "sensing"){
        personality += "S";
    } else{
        personality += "N";};

    if(a5 === "thinking" || a6 === "thinking" ){
    personality += "T";
    } else {
        personality += "F"; };

    if(a7 === "judging" || a8 === "judging"){
        personality += "J";
    } else{
        personality += "P";};
        
    return personality ;
};

submit.addEventListener("click",(event) => {
    event.preventDefault();
    const answerOne = getCheckedValue(questionOne);
    const answerTwo = getCheckedValue(questionTwo);
    const answerThree = getCheckedValue(questionThree);
    const answerFour = getCheckedValue(questionFour);
    const answerFive = getCheckedValue(questionFive);
    const answerSix = getCheckedValue(questionSix);
    const answerSeven = getCheckedValue(questionSeven);
    const answerEight = getCheckedValue(questionEight);
    
    const personalityType = getPersonalityType(answerOne,answerTwo,answerThree,answerFour,answerFive,answerSix,answerSeven,answerEight);

    
    document.querySelector('form').style.display = "none";
    
    const resultDivContainer = document.createElement('div');
    resultDivContainer.className = 'personality-indicator-container';
    resultDivContainer.innerHTML = `
        <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
    `;   document.body.appendChild(resultDivContainer);



switch(personalityType){
    case "INTJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Strategic, independent, and decisive. INTJs 
are natural long-term planners who see the big picture and work systematically toward their goals.
</p><ul class="personality-information-text-two">
<li>Often called the "rarest" personality type, making up only 1-3% of the population.</li>
<li>Known for their "death stare" when deep in thought.</li>
<li>Excel at seeing patterns and connections others miss</li>
<li>Famous INTJs: Elon Musk, Stephen Hawking, Nikola Tesla.</li>
</ul>
`; break;
    case "INTP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Logical, innovative, and curious. 
        INTPs love exploring theoretical concepts and understanding how things work at a fundamental level.</p>
        <ul class="personality-information-text-two">
        <li>Known as "absent-minded professors" - brilliant but often forgetful about practical matters.</li>
        <li>Can become so absorbed in ideas they forget to eat or sleep</li>
        <li>Excel at debugging and finding flaws in systems or logic.</li>
        <li>Famous INTPs: Albert Einstein, Bill Gates, Marie Curie.</li>
        </ul>
    `; break;
    case "ENTJ" : resultDivContainer.innerHTML =   `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Natural leaders who are confident, strategic, and results-oriented.
         They excel at organizing people and resources to achieve ambitious goals.</p>
         <ul class="personality-information-text-two">
         <li>Make up only 2-4% of population but are overrepresented in leadership positions.</li>
         <li>Often described as having "CEO energy" even in non-work settings.</li>
         <li>Can come across as intimidating but are usually trying to help others succeed</li>
         <li>Famous ENTJs: Steve Jobs, Margaret Thatcher, Gordon Ramsay.</li>
         </ul>
    `; break;
    case "ENTP": resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Enthusiastic, creative, and intellectually curious. ENTPs love exploring new ideas 
        and challenging conventional thinking.</p>
        <ul class="personality-information-text">
        <li>Known for playing "devil's advocate" even when they agree with you.</li>
        <li>Can generate dozens of ideas in minutes but struggle with follow-through.</li>
        <li>Often change careers multiple times, following their interests</li>
        <li>Famous ENTPs: Mark Twain, Walt Disney, Leonardo da Vinci</li>
        </ul>
    `; break;
    case "INFJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Insightful, principled, and creative. 
        INFJs are driven by their values and have a strong desire to help others reach their potential.</p>
        <ul class="personality-information-text-two">
        <li>Often experience "INFJ intuition" - knowing things without knowing how they know.</li>
        <li>Can be social chameleons, adapting their personality to different groups.</li>
        <li>Need significant alone time to recharge, despite being good with people.</li>
        <li>Famous INFJs: Nelson Mandela, Maya Angelou, Martin Luther King Jr.</li>
        </ul>
    `; break;
    case "INFP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Idealistic, loyal, and adaptable. INFPs are guided by 
        their personal values and seek harmony and authenticity in their lives.</p>
        <ul class="personality-information-text-two">
        <li>Often called "the most introverted of the extraverts" when passionate about something.</li>
        <li>Can be incredibly stubborn when their core values are challenged.</li>
        <li>Excel at understanding and expressing complex emotions.</li>
        <li>Famous INFPs: William Shakespeare, Kurt Cobain, J.R.R. Tolkien.</li>
        </ul>
    `; break;
    case "ENFJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Charismatic, altruistic, and inspiring. 
        ENFJs are natural mentors who can see the potential in others and help them achieve it.</p>
        <ul class="personality-information-text-two">
        <li>Often become the unofficial "counselor" in their friend groups.</li>
        <li>Can read people's emotions so well it sometimes feels like mind-reading.</li>
        <li>Struggle with saying "no" and often overcommit themselves.</li>
        <li>Famous ENFJs: Oprah Winfrey, Barack Obama, Maya Angelou.</li>
        </ul>
    `; break;
    case "ENFP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Enthusiastic, creative, and sociable. 
        ENFPs are energized by possibilities and love connecting with others on a meaningful level.
</p><ul class="personality-information-text-two">
<li>Can make friends with almost anyone within minutes of meeting them.</li>
<li>Often have multiple creative projects going simultaneously.</li>
<li>Experience emotions very intensely, both positive and negative.</li>
<li>Famous ENFPs: Robin Williams, Ellen DeGeneres, Walt Disney.</li>
</ul>
    `; break;
    case "ISTJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Practical, fact-minded, and reliable. 
        ISTJs are responsible and hardworking, preferring proven methods and stable environments.</p>
        <ul class="personality-information-text-two">
        <li>Make up about 11-14% of the population - one of the most common types.</li>
        <li>Often called the "backbone of society" due to their reliability.</li>
        <li>Have excellent long-term memory, especially for important details.</li>
        <li>Famous ISTJs: Warren Buffett, George Washington, Queen Elizabeth II.</li>
        </ul>
    `; break;
    case "ISFJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Warm-hearted, conscious, and cooperative. 
        ISFJs are supportive and always ready to protect their loved ones.</p>
        <ul class="personality-information-text-two">
        <li>Most likely to remember your birthday, favorite food, and important personal details.</li>
        <li>Often put others' needs before their own, sometimes to their detriment.</li>
        <li>Excel in service-oriented professions like healthcare and education.</li>
        <li>Famous ISFJs: Mother Teresa, Rosa Parks, Kate Middleton.</li>
        </ul>
    `; break;
    case "ESTJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Organized, group-focused, and conscientious.
         ESTJs are natural administrators who like to get things done efficiently.</p>
        <ul class="personality-information-text-two">
        <li>Often take charge in group situations, even when not officially the leader.</li>
        <li>Love traditions, established procedures, and clear hierarchies.</li>
        <li>Can be surprisingly sentimental about family and personal history.</li>
        <li>Famous ESTJs: Henry Ford, Judge Judy, Vince Lombardi.</li>
        </ul>
    `; break;
    case "ESFJ" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Caring, social, and popular. 
        ESFJs are attentive to others' needs and work hard to maintain harmony in their relationships.</p>
        <ul class="personality-information-text-two">
        <li>Often the "social glue" that holds friend groups and families together.</li>
        <li>Remember personal details about everyone they meet.</li>
        <li>Can become stressed when there's conflict in their social circle.</li>
        <li>Famous ESFJs: Taylor Swift, Bill Clinton, Nancy Reagan.</li>
        </ul>
    `; break;
    case "ISTP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Bold, practical, and experimental. 
        ISTPs are hands-on learners who love understanding how things work mechanically.</p>
        <ul class="personality-information-text-two">
        <li>Often called "the most logical of the feeling types" due to their practical problem-solving.</li>
        <li>Excel in crisis situations and can stay calm under extreme pressure.</li>
        <li>Need freedom and flexibility - hate being micromanaged.</li>
        <li>Famous ISTPs: Clint Eastwood, Michael Jordan, Bruce Lee.</li>
        </ul>
    `; break;
    case "ISFP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Charming, sensitive, and imaginative.
         ISFPs are gentle free spirits who value personal expression and authenticity.</p>
        <ul class="personality-information-text-two">
        <li>Often have a hidden artistic or creative talent that surprises people.</li>
        <li>Extremely sensitive to criticism, even when meant constructively.</li>
        <li>Live very much in the present moment and adapt well to change.</li>
        <li>Famous ISFPs: Bob Dylan, Marilyn Monroe, Frida Kahlo.</li>
        </ul>
    `; break;
    case "ESTP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Spontaneous, energetic, and pragmatic.
         ESTPs are action-oriented and thrive in dynamic, unpredictable environments.</p>
        <ul class="personality-information-text-two">
        <li>Often described as having "main character energy" - naturally draw attention.</li>
        <li>Learn best by doing rather than studying theory.</li>
        <li>Can talk their way out of almost any situation.</li>
        <li>Famous ESTPs: Donald Trump, Madonna, Ernest Hemingway.</li>
        </ul>
    `; break;
    case "ESFP" : resultDivContainer.innerHTML = `
    <div id="user-personality-indicator">
            <h2><u>Personality Type:</u></h2>
            <p class="personality-type">${personalityType}</p>
        </div>
        <p class="personality-information-text">Outgoing, friendly, and accepting. 
        ESFPs love life and new experiences, bringing enthusiasm and joy to others.</p>
        <ul class="personality-information-text-two">
        <li>Often the life of the party and can lift everyone's mood</li>
        <li>Make decisions based on how they feel in the moment</li>
        <li>Hate routine and need variety and excitement in their lives.</li>
        <li> Famous ESFPs: Elvis Presley, Marilyn Monroe, Will Smith.</li>
        </ul>
    `; break;
}

localStorage.setItem("personalityType",personalityType);
localStorage.setItem("testCompleted","true");

});

localStorage.setItem("personalityType",personalityType);
localStorage.setItem("testCompleted","true");





