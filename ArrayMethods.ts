// Array Methods
// push - adds a value to the end of an array.
let arr1 : number[] = [10, 20, 30, 40];
arr1.push(50, 60)
console.log(arr1);
// pop - removes a value from the end of an array.
let arr2 : number[] = [10, 20, 30, 40];
arr2.pop();
console.log(arr2);
// shift - removes a value from the bgining of an array.
let arr3 : number[] = [10, 20, 30, 40];
arr3.shift();
console.log(arr3);
// unshift - adds a value to the begining of an array.
let arr4 : number[] = [10, 20, 30, 40];
arr4.unshift(5, 7);
console.log(arr4);

// splice - It can add / replace / remove from any index of the array.
// splice syntax - variable.splice(index,splicenum,value)
// splicenum: 0 - add, 1 - replace/remove(by using empty quotes).

// Add with splice
let arr5 : number[] = [10, 20, 40, 50];
arr5.splice(2,0,30);
console.log(arr5);
// Replace with splice
let arr6 : number[] = [10, 20, 30, 40];
arr6.splice(2,1,50);
console.log(arr6);
// remove with splice
let arr7 : number[] = [10, 20, 30, 40];
arr7.splice(2,1);
console.log(arr7);

// sort - sort in ascending or descending order of numbers in an array.
let arr8 : number[] = [20, 10, 40, 30];
arr8.sort();
console.log(arr8);
// sort in descending (excercise).
let arr9 : number[] = [20, 10, 40, 30];
arr9.sort().reverse();
console.log(arr9);
// sort - sort in ascending order of strings in an array.
let arr10 : string[] = ['amos','anu', 'ajay', 'praveen'];
arr10.sort();
console.log(arr10);
// sort - sort in descending order of strings in an array.
let arr11 : string[] = ['amos','anu', 'ajay', 'praveen'];
arr11.sort().reverse();
console.log(arr11);
// sort - sort in ascending order of strings in an array - uppercase effect.
let arr12 : string[] = ['amos','anu', 'Ajay', 'Praveen'];
arr12.sort();
console.log(arr12);