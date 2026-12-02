// class
// object
// method

class room{
    colour() : void {console.log('i need white colour in the room');}
    ac() : void {console.log('i need an ac in the room');}
    table(a : string) : any {console.log(a);}
}
const ref = new room();
ref.colour();
ref.ac();
ref.table('i need iron table');
