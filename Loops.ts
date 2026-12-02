// Loops
// Caution :
// If iteration is set wrongly result will keep on run infinite huge cycles in seconds
// and chance of system hangup So stop quickly and be safe

// for loop syntax      - for (initialization; condition; iteration) {console.log}

// while loop syntax    - initialization; while (condition) {console.log; iteration}

// do while loop syntax - initialization; do {console.log; iteration} while (condition)



// for loop
// Syntax: for(initialization; condition; iteration) {console.log};
for (let a : number = 1; a<=5; a++) {console.log(a)}; // Prints 1 2 3 4 5

// Task 1 Print 5 to 1 in reverse.
for (let b : number = 5; b>=1; b--) {console.log(b)}; // Prints 5 4 3 2 1

// Task 2 Print a string 5 times using for loop.



// while loop
// Syntax: initialization; while (condition) {console.log; iteration}
let cc : number = 5; while (cc>=1) {console.log(cc); cc--;} // Prints 5 4 3 2 1


// do while loop
// Syntax: initilization; do {console.log; iteration} while (condition)
let j : number = 1; do {console.log(j); j++} while (j<=5); // Prints 1 2 3 4 5

// if condition is set wrong still do while loop will run for single step and then stop
// where as for and while loops will stop without executing anything
// reason is do while loop run first before checking condition and then check



// for of
let larray: string[] = ["sunday", "monday", "tuesday", "thursday", "friday", "saturday"];
for(let spl of larray) {
    console.log(spl);
// console.log(spl.charAt(0).toUpperCase()+spl.slice(1)
};
// for in
let obj3 : any ={
name1: "deepak",
placel: "chennai",
age1: 15,
}
for(let sp12 in obj3){
console.log(obj3[sp12]);
}














// Loops

// for loop
// Syntax: for(initialization; condition; iteration){};

// for (let a : number = 2; a<=5; a++){
//     console.log(a);
    
// };
// Task 1 Print 5 to 1 in reverse.
// for (let b : number = 5; b>=1; b--){
//     console.log(b);
      
// };
// Task 2 Print a string 5 times using for loop.


// while loop
// Syntax:
// initialization
// while (condition){console.log; iteration}

// let c : number = 5;
// while (c>=1){
//     console.log(c);
//     c--;
// }

// do while loop
// Syntax:
// do while
//initilization
// do {
// log()
// iteration
// }while(condition)
// let j : number = 1;
// do{
// console.log(j);
// j++;
// }while(j<=5)

// for of
