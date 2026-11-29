
export {};
import Prompt from "prompt-sync";
const input = Prompt({ sigint: true });

/////////////// while loops ///////////////

// print all the numbers from 0 to 100
// let i = 0;
// let o = 100;
// while (i <= 100) {
//   console.log(i)
//   i = i + 1;
// }
// add up all the numbers from 0 to 100
// let i = 1;
// let bucket = 0;
// while (i <= 100) {
//   bucket = bucket + i;
//   i = i + 1;
// }
// console.log(bucket);
// create a string of aaaaaaaa using loops
// let i = 1;
// let bucket = "";
// while (i <= 1000000) {
//   i = i + 1;
//   bucket = bucket + "(justin louie) ";
// }
// console.log(bucket);

// say JaydenJayden... 10 times
// let i = 1;
// let bucket = "";
// while (i <= 10) {
//   i = i + 1;
//   bucket = bucket + " ";
// }
// console.log(bucket);

// say lololol....., 100 times
// let i = 1; // you also cannot change this line
// let bucket = "";
// while (i <= 100) { // you also cannot change this line
//   i = i + 1; // you also cannot change this line
//   if (i % 2 == 0) {
//     bucket = bucket + "l";
//   } else {
//     bucket = bucket + "o";
//   }
// }
// console.log(bucket);


// keep asking me for a number until I input an even
// number

let attempts = 1;
let n = input("type a number: ");

while (n % 2 == 1) {
  n = input("please try again☹️ ");
  attempts = attempts + 1;
}
if (attempts > 1) {
  console.log("Yay! It took you " + attempts + " tries.🕰️");
} else {
  console.log("Yipee! A even number!😀");
  console.log("Yay! It took you " + attempts + " try.🕰️");
}
// create a password checker, where you keep asking
// me for a password until I get it right, then log
// me in  

// play best 3 out of 5 rock-paper-scissors

// calculate the Fibonacci sequence

// calculate interest rate

// How many times would you have to fold a piece of paper in half for it to reach the Moon?
// distance between earth and moon is 384,000km
// a paper is 0.01cm thick

// draw a diagonal line with #, with length n

// draw a diagonal line with #, with length n,
// going the other way

// print true if n is prime, false otherwise
// let n = 54;
 