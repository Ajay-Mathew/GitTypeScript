class empdet {
    readonly name : string;
    id : string|number;
    place ?: string;
    constructor(empname : string, empid : string|number, empplace ?: string){
        this.name = empname;
        this.id = empid;
        this.place = empplace;
    }
    bestemp(){
        console.log(`The name of the employee is ${this.name} \n The employee id is ${this.id} \n The employee comes from ${this.place}`);       
    }
}
const winneremp = new empdet('Ajay', 'GXL2562');
winneremp.name = 'Praveen';
winneremp.bestemp();

// class empdet {
//     name : string;
//     id : string|number;
//     place : string;
//     constructor(empname : string, empid : string|number, empplace : string){
//         this.name = empname;
//         this.id = empid;
//         this.place = empplace;
//     }
//     bestemp(){
//         console.log(`The name of the employee is ${this.name} \nThe employee id is ${this.id} \nThe employee comes from ${this.place}`);       
//     }
// }
// const winneremp = new empdet('Ajay', 'GXL2562', 'Chennai');
// winneremp.bestemp();
