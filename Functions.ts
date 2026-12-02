/* function */


/* named function - named as a() - without parameter and arguement */
/* Syntax - function name() : datatype{ statements } name() */
function afunction() : void {
/* arithmatic add */
let b : number = 30
let c : number = 2
console.log(b+c);
let d : number[] = [10, 20, 30, 40];
d.splice(2,1,50); // Array Replace with splice Method
console.log(d)
};
afunction();


/* function with return 
/* Syntax - function FunctionName (Parameter) : DataType { Statement ; return StatementName } console.log(FunctionName(ArgumentValue)); */
/* Detailed Syntax - function Name1(Name2:DataType) : DataType { Name3Statement; return Name3 } console.log(Name1(Value)); */

/* return data type as number 
if return data type is not a number it shows error */
function e (f : number) : number {
let g = f*f;
return g
};
console.log(e(5)); //result is 5*5=25

/* return data type as string 
if return data type is not a string it shows error */
function h (i : string) : string {
let j ='Name' + ' ' + i;
return j 
};
console.log(h('Ajay')); //result is Name Ajay

/* function without return - return data type is any */
/* Syntax - function FunctionName (Parameter) : DataType { Statement ; console.log(StatementName) }; FunctionName (ArguementValue) */
/* Detailed Syntax - function Name1(Name2:DataType) : DataType { Name3Statement ; console.log(Name3) }; Name1(Value); */
function k (l : number) : any {
let m = 'Age'+' '+l ;
console.log(m)
};
k(25); //result is Age 25*


/* named function with rest parameter - multiple values for parameter */

/* output in single row - using return */
function n (o:string, p:number) : any {
let q = 'Name' + ' ' + o + ' ' + 'Age' + ' ' + p
return q
}
console.log(n('Ajay', 25));

/* output in separate rows using without return */
function r (s:string, t:number) : any {
let u = 'Name' + ' ' + s
console.log(u)
let v = 'Age' + ' ' + t
console.log(v)
}
r('Amos', 52);


/* named function with optional parameter 
Uses ? at optional parameter*/
function w (x:string, y:number, z?:string ) : any {
let a1 = 'Name' + ' ' + x
console.log(a1)
let b1 = 'Age' + ' ' + y
console.log(b1)
let c1 = 'Place' + ' ' + z
//console.log(c1)
}
w('Amos', 52);


/* named function with default parameter 
Value directly given in parameter*/
function w1 (x2:string, y2:number, z2:string='Chennai' ) : any {
let a2 = 'Name' + ' ' + x2
console.log(a2)
let b2 = 'Age' + ' ' + y2
console.log(b2)
let c2 = 'Place' + ' ' + z2
console.log(c2)
}
w1('Amos', 52);

/* Anonymous / Nameless Function. */
(function (strng : string){
    console.log(strng);
    
})('hello');

/* Arrow / Lambda Function.
Syntax: ()=>{} */
let fun3 = (aro : string)=>{console.log(aro)}
fun3('hello arrow function');

let func1 = (aro : string)=>{console.log(aro)}
func1('hello arrow function');