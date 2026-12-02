/* Advanced array methods - map, filter, reduce */

/* map - modify/transform all values/index in array 
Using arithmatic operators +, -, *, /,...etc 
Syntax - variable.map((value,index,accumulator)=>) 
accumulator not work */
let advarr1 : number[] = [10, 20, 30, 40, 50];
/* value+5 - 5 added to all values in array */
let advarr2 = advarr1.map((v,i,a)=>v+5);
console.log(advarr2);
/* index+2 - 2 added to all index number in array */
let advarr3 = advarr1.map((v,i,a)=>i+2);
console.log(advarr3);

/* filter - Giving filtered values/index in array 
Using relational operators <, >, =, >=,... etc 
Syntax - variable.filter((value,index,accumulator)=>) 
accumulator not work */
let advarr4 : number[] = [10, 20, 30, 40, 50];
/* value>=30 - Gives values 30 and above in array */
let advarr5 = advarr4.filter((v,i,a)=>v>=30);
console.log(advarr5);
/* index>=3 - Gives values of index 3 and above in array */
let advarr6 = advarr4.filter((v,i,a)=>i>=3);
console.log(advarr6);

/* reduce - Giving accumulator value in array 
Using arithmatic operators +, -, *, /,...etc 
Syntax - variable.reduce((accumulator,currentvalue)=>) */
let advarr7 : number[] = [10, 20, 30, 40, 50];
/* + adding all values in array as 10+20+30+40+50=150 */
let advarr8 = advarr7.reduce((a,c)=>a+c);
console.log(advarr8);
/* - substracting all values in array as 10-20-30-40-50=-130 */
let advarr9 = advarr7.reduce((a,c)=>a-c);
console.log(advarr9);