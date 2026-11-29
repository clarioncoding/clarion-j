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

// 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233
// calculate the Fibonacci sequence
let a = 0;
let b = 1;
let i = 0;
let bucket = 0;
while (i < 100) {
  console.log(bucket);
  a = b;
  b = bucket;
  bucket = a + b;
  i = i + 1;
}

//the kalalalalipi sequence
// a b bucket
// 0 1 1
// 1 1 2
// 2 2 4


// 1 2 3
// 2 3 5


// //the jayden idea
// 0 + 1 = 1
// 0 + (1) + (1) = 2
// (1) + [2] = 3




// calculate interest rate
// let interestRate = 1.04;
// let money = 1000;
// let years = 20;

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
 