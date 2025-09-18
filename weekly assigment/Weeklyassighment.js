
const prompt = require('prompt-sync')(); 

let gamemode = prompt("What gamemode would yo like to play(max score or three and out): ");
let isPlaying = true;
var points = 0;
var radNum3;


function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function question(x, y){
    let radNum1 = getRandomInt(x, y);
    let radNum2 = getRandomInt(x, y);
    let symbol;
    var answer;

    if(radNum3 === 1){
        answer = radNum1 + radNum2;
        symbol = "+";
    }
    else if(radNum3 === 2){
        answer = radNum1 - radNum2;
        symbol = "-";
    }
    else if(radNum3 === 3){
        answer = radNum1 * radNum2;
        symbol = "*";
    }
    else if(radNum3 === 4){
        answer = radNum1 / radNum2;
        symbol = "/";
    }
    let input = prompt(`Solve ${radNum1} ${symbol} ${radNum2} = `);
        if(Number(input) === answer){
            points += 10;
            return "Correct +10 points";
        }
        else if(isNaN(input)){
            return "Next Question";
        }
        else{
            if(gamemode === "max score"){
                points -= 10;
                return `Wrong, the answer was ${answer}, -10 points`;
            }
            else{
                lives--;
                return `You have (${lives}/3) lives left.`;
            }
        }
    }


while(isPlaying === true){
    if(gamemode === "max score"){
            let difficulty  = prompt("What difficulty do you want (easy, med, hard): ");
            if(difficulty  === "easy"){
                for(i=1;i<20;i++){
                    radNum3 = getRandomInt(1,2)
                    console.log(question(1,9));
                }
                console.log(`Your score was ${points}`);
                console.log("Game Over");
                isPlaying = false
            } 
            else if(difficulty  === "med"){
                for(i=1;i<20;i++){
                    radNum3 = getRandomInt(1,3)
                    if(radNum3 === 1 || radNum3 === 2){
                        console.log(question(1,99));
                    }
                    else{
                        console.log(question(1,9));
                    }
                }
                console.log(`Your score was ${points}`);
                console.log("Game Over");
                isPlaying = false;
            }
            else if(difficulty  === "hard"){
                for(i=1;i<20;i++){
                radNum3 = getRandomInt(1,4)
                if(radNum3 === 1 || radNum3 === 2){
                    console.log(question(1,200));
                }
                else if(radNum3 === 3){
                    console.log(question(1,99));
                }
                else if(radNum3 === 4){
                    console.log(question(1,9));
                }
                }
                console.log(`Your score was ${points}`);
                console.log("Game Over");
                isPlaying = false;
            }
        }
        else if(gamemode === "three and out"){
            var lives = 3;
            let difficulty = prompt("What difficulty do you want(easy, med, hard): ");
             if(difficulty  === "easy"){
                while(lives !== 0){
                    radNum3 = getRandomInt(1,2);
                    if(radNum3 === 1 || radNum3 === 2){
                        console.log(question(1,9));
                    }
                    if(points <= 0){
                        points = 0;
                        console.log(`your score is ${points}`);
                    }
                    else{
                        console.log(`your score is ${points}`);
                    }
                }
            } 
            if(difficulty  === "med"){
                while(lives !== 0){
                    radNum3 = getRandomInt(1,3);
                    console.log(question(1,12));
                    if(points <= 0){
                        points = 0;
                        console.log(`your score is ${points}`);
                    }
                    else{
                        console.log(`your score is ${points}`);
                    }
                }
            }
                if(difficulty  === "hard"){
                    while(lives !== 0){
                        radNum3 = getRandomInt(1,4);
                        if(radNum3 === 1 || radNum3 === 2){
                            console.log(question(1,200));
                        }
                        else if(radNum3 === 3){
                            console.log(question(1,99));
                        }
                        else if(radNum3 === 4){
                            console.log(question(1,9));
                        }
                        else if(points <= 0){
                            points = 0;
                            console.log(`Current score ${points}`);
                        }
                        else{
                            console.log(`Current score ${points}`);
                        }
                        console.log(`This is your final score! ${points}`)
                }
            }
        }
        else{
            gamemode = prompt("What gamemode would you like to play(max score or three and out): ");
        }
}


 
   

   
