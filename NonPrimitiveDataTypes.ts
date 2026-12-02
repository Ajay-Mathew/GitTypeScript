// array []
// [tuple]
// object

// array []
let arr : any[] = ['hi', 20, 55, 'hello'];
console.log(arr);

// [tuple]
let tup : [string, number, string, number] = ['chennai', 99, 'bangalore', 65];
console.log(tup);

// object{}
let obj : any = {
    name : 'ajay',
    place : 'chennai',
    age : 25,
}
console.log(obj.place);

// object{} with type

type tp = {
    name : [string, string, string, string]
    place : [string, string, string, string]
    age : [number, number, number, number,]
}

let object : any = {
    name : ['ajay', 'kevin', 'prakash', 'ragu'],
    place : ['chennai', 'hyderabad', 'jaffna', 'chennai'],
    age : [25, 25, 25, 24]
}
console.log(object);