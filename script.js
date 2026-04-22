let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0, losses: 0, ties: 0
};
updateresult();

function computetchoice(){
    const random_no = Math.random();
    let computermove ='';

    if(random_no>=0 && random_no<0.33){
        computermove = 'rock';
    }
    if(random_no>=0.33 && random_no<0.66){
        computermove = 'paper';
    }
    if(random_no>= 0.66 && random_no<=1){
        computermove = 'scissors';
    }
    return computermove;
}

function playGame(playerMove){
    const computerMove = computetchoice();
    let result ="";
    if (playerMove === "scissors") {
          if (computerMove === "rock") {
            result = "You Lose.";
          } else if (computerMove === "paper") {
            result = "You Win!.";
          } else if (computerMove === "scissors") {
            result = "Tie.";
          }
        } else if (playerMove === "paper") {
          if (computerMove === "rock") {
            result = "You Win!";
          } else if (computerMove === "paper") {
            result = "Tie.";
          } else if (computerMove === "scissors") {
            result = "You Lose.";
          }
        } else if (playerMove === "rock") {
          if (computerMove === "rock") {
            result = "Tie.";
          } else if (computerMove === "paper") {
            result = "You Lose.";
          } else if (computerMove === "scissors") {
            result = "You Win!";
          }
        }
       
        if (result === "You Win!") {
          score.wins += 1;
        } else if (result === "You Lose.") {
          score.losses += 1;
        } else if (result === "Tie.") {
          score.ties += 1;
        }
        localStorage.setItem("score", JSON.stringify(score));
        
        updateresult();
         document.querySelector(".js-result").innerHTML = result;

        document.querySelector(".js-move").innerHTML= ` You
        <img src="image/${playerMove}-emoji.png" class="move-icon" />
        <img
            src="image/${computerMove}-emoji.png"
            class="move-icon"
            alt=""
        />
        Computer `;

       


}
 
function updateresult(){
    document.querySelector(
          ".js-score"
        ).innerHTML = ` Wins: ${score.wins}, Losses: ${score.losses}, Tie: ${score.ties}`;
}
