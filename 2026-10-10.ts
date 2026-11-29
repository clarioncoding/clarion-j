export {};
import Prompt from "prompt-sync";
const input = Prompt({ sigint: true });

/////////////// while loops ///////////////

// print all the numbers from 0 to 100
// let i = 0;
// let u = 100;
// while (i <= u) {
//   console.log(i);
//   i = i + 1;
// }

// create a string of aaaaaaaa using loops
// let i = 0;
// let b = "";
// while (i < 20000) {
//   b = b + ")-;;';%^&**7&'";
//   i = i + 1;
// }
// console.log(b);

// count how many digits are in n
// let n = 199999999999999999999;
// let i = 1;
// while (n > 9) {
//   i = i + 1;
//   n = n / 10;
// }
// console.log(i);

// keep asking me for a number until I input an even
// number
let n = input("type a number: ");
let i = 1;
while (n % 2 == 1) {
  n = input("Try Again ");
  i = i + 1;
  
}
console.log("Yipee! You got it in "+ i + (i > 1 ? " tries" : " try"));

// create a password checker, where you keep asking
// me for a password until I get it right, then log
// me in   

// play best 3 out of 5 rock-paper-scissors

// calculate the Fibonacci sequence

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
 