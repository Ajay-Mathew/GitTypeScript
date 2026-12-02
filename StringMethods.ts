// length:        Returns the length of the string.
// toUpperCase(): Converts the entire string to uppercase.
// toLowerCase(): Converts the entire string to lowercase.
// split():       Splits the string into an array of substring
// join() :       it is use to joining the words
// reverse():   Reverses the order of elements in the array.
// charAt(index): Returns the character at the specified index.
// indexOf():       Returns the index of the first occurrence of the specified substring.
// lastIndexOf(): Returns the index of the last occurrence of the specified substring.
// slice():            Extracts a section of the string (similar to substring)
// substring() :     it use to get a particle value in the string value
// replace():        Replaces the specified value with a new value.
// replaceAll():   it use to replace all the words in the given para
// trim():           Removes whitespace from both ends of the string.
// concat():       Joins two or more strings.
// startsWith(): Checks if the string starts with the specified substring.
// endsWith():  Checks if the string ends with the specified substring.
// includes():    Checks if the string contains the specified substring.

let str11 : string = 'Hello Java Welcome to Java World.'
console.log(str11.length);
console.log(str11.toUpperCase());
console.log(str11.toLowerCase());
console.log(str11.split("").reverse().join(""));
console.log(str11.charAt(6));
console.log(str11.indexOf('J'));
console.log(str11.lastIndexOf('j'));
console.log(str11.slice(5));
console.log(str11.substring(0,5));
console.log(str11.replace("java", "typescript"));
console.log(str11.replaceAll('java', "ts"));
console.log(str11.trim());
console.log(str11.concat(" nice to meet you"));
console.log(str11.startsWith('H'));
console.log(str11.endsWith("g"));
console.log(str11.includes ("wec"));

let str22 : string = "Hello I'm Ajay";
console.log(str22.split(" ").reverse().join(" "));

let str33 : string = "banana";
//let count = ();