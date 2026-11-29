// export {};
// import Prompt from "prompt-sync";
// const input = Prompt({ sigint: true });

/////////////// while loops ///////////////

// print all the numbers from 0 to 100
// let i = 0;
// while (i <= 100) {
//   console.log(i);
//   i = i + 1;
// }

// create a string of aaaaaaaa using loops
// let b = "";
// let i = 0;
// while (i < 10) {
//   b = b + "justin beaver";
//   i = i + 1;
// }
// console.log(b);

// count how many digits are in n
// let n = 1;
// let i = 0;
// let b = 1;
// while (n >= b) {
//   b = b * 10;
//   i = i + 1;
// }
// console.log(i);

// create a password checker, where you keep asking
// me for a password until I get it right, then log
// me in   
// export {};
// import Prompt from "prompt-sync";
// const input = Prompt({ sigint: true });

// let actualPassword = "PassyWordy123";
// let password = "";
// while (password != actualPassword){
//   password = input("GIMME DA PASSWORD! ");
// }
// console.log("HOW DID YOU GET IT???");

// play best 3 out of 5 rock-paper-scissors
export {};
import Prompt from "prompt-sync";
const input = Prompt({ sigint: true });

let i = 0;
let score1 = 0;
let score2 = 0;
while (score1 < 3 || score2 < 3) {
  i = i + 1;
  let player1 = input("Rock Paper Scissors SHOOT!");
  let player2 = input("Second Rock Paper Scissors SHOOT!");
    if (player1 == player2) {
    console.log("OH MY GOD ITS A TIE!");
  } else if (player1 == "paper" && player2 == "rock") {
    console.log("PLAYER 1 WINS!");
    score1 = score1 + 1;
  } else if (player1 == "scissors" && player2 == "paper") {
    console.log("PLAYER 1 WINS!");
    score1 = score1 + 1;
  } else if (player1 == "rock" && player2 == "scissors") {
    console.log("PLAYER 1 WINS!");
    score1 = score1 + 1;
  } else {
    console.log("PLAYER 2 WINNNNNNNNNNNNNNNNNNNs");
    score2 = score2 + 1;
  }
}
if (score2 < score1) {
  console.log("PLAYER 1 WINS");
} else {
  console.log("PLAYER 2 WINS!");
}


//paper, rock
//scissors paper
//rock, scissors











// calculate interest rate

// How many times would you have to fold a piece of paper in half for it to reach the Moon?
// distance between earth and moon is 384,000km
// a paper is 0.01cm thick

// print the multiplication table

// Build a number staircase. If n = 5, print:
// 1
// 12
// 123
// 1234
// 12345

// draw full box with #, with length n

// draw an empty box with #, with length n
// #####
// #   #
// #   #
// #   #
// #####

// Draw a pyramid with size n
//    #
//   ###
//  #####
// #######

// draw a diagonal line with #, with length n

// draw a diagonal line with #, with length n,
// going the other way

// print true if n is prime, false otherwise
// let n = 54;
 