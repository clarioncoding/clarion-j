// what are all the comparison operators?
// ><<=>= == !=
// what are the 5 math operators?
// + - * / %

/////////// if statements //////////
// let a = 6;
// let b = 12;

// if (a > b) {
//   console.log("yay");
// }

// say BIG if n is greater than 5000
// let n = 30000;
// if (n > 5000) {
//   console.log("BIG");
// }

// say negative if n is negative
// let n = 55;
// if (n < 0) {
//   console.log("negative");
// }


// if and else
// let a = 6;
// let b = 12;

// if (a > b) {
//   console.log("yes");
// } else {
//   console.log("no");
// }
// console.log("code is done running.")


// print the absolute value of n
// let n = -50;
// if (n > 0) {
//   console.log(n);
// } else {
//   console.log(n * -1);
// }


// if (n < 0) {
//   n = n * -1;
// } else 
// console.log(n);


// print the nearest odd number to n (round up)
// let n = 8;
// if (n % 2 == 1) {
//   console.log(n);
// } else {
//   console.log(n + 1);
// }

// print the min of a and b
// let a = 35;
// let b = 4;
// if (a > b) {
//   console.log(b);
// } else {
//   console.log(a);
// }
  
/////////// boolean and ///////////
// let a = true;
// let b = false;
// console.log(a && b);

// let a = false;
// let b = true;
// console.log(a || b); 

// Serai goes shopping, she wants to buy things that are balloons or things that are red
// True or false, will Serai buy the following:
// a blue balloon t
// a red pen t
// a red balloon t
// a blue pen f

// Ms.Clara goes shopping. She wants to buy things that are balloons and are red
// True or false, will Ms.Clara buy the following:
// a blue balloon f
// a red pen f
// a red balloon t
// a blue pen f

// Jayden goes shopping. He wants to buy things that are balloons or things that are not red
// True or false, will Jayden buy the following:
// a blue balloon t
// a red pen f 
// a red balloon t
// a blue pen t

// Ms.Clara goes shopping. She wants to buy things that are balloons and are not red
// True or false, will Ms.Clara buy the following:
// a blue balloon t
// a red pen f
// a red balloon f
// a blue pen f


// print if a is a valid dice roll number or not
// let a = 1;
// console.log(a <= 6 && a >= 1);


// print if someone of age is in elementary school or not
// let age = 3;
// console.log(age <= 10 && age >= 5);

// print if a number is a 3 digit number
// let n = 100;
// console.log(n <= 9999 && n >= 1000);

// use case - users and passwords
// print "you have logged in", or "you arent allowed in"
// let actualUser = "Jayden";
// let actualPassword = "abcde";

// let typedUser = "Jayden";
// let typedPassword = "abcde";
// if (typedUser == actualUser && typedPassword == actualPassword) {
//   console.log("You have logged in");
// } else {
//   console.log("you arent allowed in");
// }



// do the previous code, but input the user and password
export {};
import Prompt from "prompt-sync";
const input = Prompt({ sigint: true });


let actualUser = "Jayden";
let actualPassword = "abcde";

let typedUser = input ("Type your userame: ");
let typedPassword = input ("Type your password; ");

if (typedUser == actualUser && typedPassword == actualPassword) {
  console.log("You have logged in");
} else {
  console.log("you arent allowed in");
}
// do the previous code, input the user and password,
// and tell me how much money I have in my account.
// let JaydenMoney = 120;
// let seraiMoney = 26;

// write rock paper scissors
// let player1 = "rock"
// let player2 = "scissors"

/////////// while loops ///////////
// let i = 0;
// while (i < 10) {
//   console.log(i);
//   i = i + 1;
// }

// loop from 0 to 99

// loop from 1 to 100

// loop from 0 to 100, only even numbers

// loop forever

// loop from 100 to 0

// loop from 1 to 100, but ignore numbers that are
// multiples of 5

// loop from 1 to 100, and for the numbers that are
// divisible by 7, draw an arrow to it and say so

// loop from 1 to 100, and tell me whether each number
// is even or odd

// print:
//   duck
//   duck
//   goose
// n times

// print all the even numbers from 100 to 1 backwards

// add up all the numbers from 1 to 100

// create multiplication, without using *

// create division, without using /

// create remainder, without using %

// make a stopwatch, with minutes and seconds

// create a string of aaaaaaaa using loops

// say Jayden-Jayden... 10 times

// say lololol....., 100 times

// keep asking me for a number until I input an even
// number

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
