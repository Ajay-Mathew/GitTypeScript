// Interface

interface stddet {
    readonly name : string;
    place : string;
    age : number;
    id ?: number;
}
let stdfile : stddet = {
    name : 'Ajay',
    place : 'Chennai',
    age : 25,
    id : 2562,
}
// stdfile.name = 'Mathew';
console.log(stdfile);

// Interface with Implements
interface parent2 {
    car() : void;
    silver() : void;
    home() : void;
}

class child2 implements parent2 {
    car(): void {console.log('BMW');}
    silver(): void {console.log('5kg');}
    home(): void {console.log('3bhk');}
}
const ref2 = new child2();
ref2.car();
ref2.home();
ref2.silver();