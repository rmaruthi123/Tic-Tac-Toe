let userScore=0;
let compScore=0;
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const genCompChoice=()=>{
    const options=["Rock","Paper","Scissor"];
    return options[Math.floor(Math.random()*3)];
};

const drawGame=()=>{
    
    msg.innerText="Game was draw";
    msg.style.backgroundColor="#081b31";
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        
        msg.innerText=`You Won! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
      }else{
        compScore++;
        compScorePara.innerText=compScore;
        
        msg.innerText=`You Lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
      }  
};

const playGame=(userChoice)=>{
    
    //Generate comp choice
    const compChoice=genCompChoice();
    

    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice=="Rock"){
            userWin=(compChoice=="Paper")?false:true;
        }else if(userChoice=="Paper"){
            userWin=(compChoice=="Scissor")?false:true;
        }else if(userChoice=="Scissor"){
            userWin=(compChoice=="Rock")?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
      
    }

};
choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});