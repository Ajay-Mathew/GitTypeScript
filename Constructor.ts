class car {
    brand: string;
    price: string;
    speed: string;
    constructor (brand : string, price : string, speed : string) {
        this.brand= brand;
        this.price=price;
        this.speed=speed;
    }
    finalcar (){
        console.log("I need ", this.brand, "car");
        console.log("The minimum of the car price is ",this.price);
        console.log("The minimum of the car speed is ",this.speed);
}
}
const output = new car ("BMW", "80lakhs", "200kmph");
output.finalcar()