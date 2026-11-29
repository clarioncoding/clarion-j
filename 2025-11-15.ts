export {};
import Prompt from "prompt-sync";
const input = Prompt({ sigint: true });

// // What do I do?
// let n = input("type your name: ")
// console.log("hi", n)


// // What do I do?
// let firstName = input("Write your first name ");
// let lastName = input("Write your last name ");
// let date = input("Write your date of birth ");
// let month = input("Write your month of birth ");
// let year = input("Write your year of birth ");
// console.log(firstName, lastName + " was born on " + month + "/" + date + "/" + year);



/////////// variables - numbers ///////////
// operators: + - * / %

// // What do I do?
// console.log(5 + 4); // 9
// console.log(2 * 5); // 10
// console.log(7 - 3); // 4
// console.log(24 / 6); // 4
// console.log(12 + 2 * 3); // 18
// console.log((5 + 2) * 3); // 21
// console.log(8 % 3); // 2



/////////// variables - booleans ///////////
// let a = true;
// let b = false;
// console.log(a); // true 
// console.log(b); // false



// Calculating booleans using comparisons
// let a = 5;
// let b = 4;
// let c = 1;

// console.log(a == a); // True
// console.log(a == b); // False
// console.log(a == b + c); // True

// console.log(a != a); // false
// console.log(a != b); // true
// console.log(a != b + c); //false

// console.log(a > b); // true
// console.log(b > a); // false
// console.log(a > b + c); // false
// console.log(a <= b + c); // true
// console.log(a <= b); // false
// console.log(a >= b + c); // true



// assigning booleans to variables
// let d = a == a;
// console.log(d); // true 
// d = a == b; 
// console.log(d); // false
// d = a == b + c;
// console.log(d); // true
// d = a != b + c;
// console.log(d); // false






/////////// if statements //////////
//let a = 1;
//let b = 5;

//if (a > b) {
  //console.log("a is bigger than b");
//}
//console.log("code is done running.")
// let a = 1;
// let b = 2;
// let c = 3;
// let d = input("Answer 1 + 2: ");

// if (d == 3) { 
//   console.log ("You are correct.");
// }
// if (d != 3) {
//   console.log ("You are wrong");
// }


let actualPassword = "passcode";
let userInput = input("type your password: ");

if (userInput == actualPassword) { 
  console.log ("You have logged in.");
} else {
  console.log ("Get Out!!!!!!!!!!!!!!!!!!!");
}


// print the absolute value of a
// let a = -565;

// print the max of a and b
// let a = 5;
// let b = 34;

/////////// boolean and ///////////
// let a = true;
// let b = true;
// console.log(a && b);

// Serai goes shopping, she wants to buy things that are balloons or things that are red
// True or false, will Serai buy the following:
// a blue balloon
// a red pen
// a red balloon
// a blue pen

// Clara goes shopping. She wants to buy things that are balloons and are red
// True or false, will Clara buy the following:
// a blue balloon
// a red pen
// a red balloon
// a blue pen

// Jayden goes shopping. She wants to buy things that are balloons or things that are not red
// True or false, will Jayden buy the following:
// a blue balloon
// a red pen
// a red balloon
// a blue pen

// Ms.Clara goes shopping. She wants to buy things that are balloons and are not red
// True or false, will Ms.Clara buy the following:
// a blue balloon
// a red pen
// a red balloon
// a blue pen

// // use case - users and passwords
// let user = "Jayden";
// let password = "abcde";
// if (user == "Jayden" && password == "abcde") {
//     console.log("hello Jayden");
// } else if (user == "serai" && password == "12345") {
//     console.log("hello serai");
// } else {
//     console.log("we don't know you");
// }

// do the previous code, but input the user and password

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
