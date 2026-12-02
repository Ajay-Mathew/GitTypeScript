//Arithmetic Operators

//add +
//sub -
//mul *
//div /
//modulus %
//exponent **
//increment ++
//decrement --

let aa : number = 30;
let ac : number = 2;

console.log(aa+ac);
console.log(aa-ac);
console.log(aa*ac);
console.log(aa/ac);
console.log(aa%ac);
console.log(aa**ac);

let i : number = 10;
i++
console.log(i); //10+1=11

let d : number = 10;
d-- //10-1=9
console.log(d);

// Problem: Return same as input, use increment / decrement 
let aj : number = 50;
aj++
aj--
console.log(aj);

//Assignment Operator
let asd : number = 20;
asd+=20;
console.log(asd);

let qwe : number = 20;
qwe-=10;
console.log(qwe);

let rty : number = 20;
rty*=20;
console.log(rty);

let uio : number = 20;
uio/=2;
console.log(uio);

let bnm : number = 20;
bnm%=2;
console.log(bnm);

let zxc : number = 20;
zxc**=2;
console.log(zxc);

//Relational Operators
// <
// >
// <=
// >=
let l1 : number = 10;
let g1 : number = 10;
console.log(l1<g1);
console.log(l1>g1);
console.log(l1<=g1);
console.log(l1>=g1);


//logical operators
//&&
//||
//!
let hi1 : number = 10;
let hello1 : number = 10;
console.log(hi1!=hello1);

//strict operator
// ==    --> loose equality / double equal - checks only value.
// ===   --> strict equality / triple equal - checks value and data type
let num1 : number = 10;
let str1 : string = '10';
console.log(num1 == str1);
console.log(num1 === str1);

// Ternary/Conditional/Optional Operators
// ? :
let age : number = 20;
let res = (age>18)?'Eligible to vote':'Not Eligible to vote';
console.log(res);
//&&
let aged : number = 96;
let result = (aged>18 && aged<=95)?'Eligible to vote':'Not Eligible to vote';
console.log(result);
//||
let mark : number = 75;
let rank = (mark>=35 || mark<=100)? 'Pass':'Fail';
console.log(rank);
//|| return false value using || (or operator)
let marks : number = 34;
let ranks = (marks>=35 || marks>=35)? 'Pass':'Fail';
console.log(ranks);
