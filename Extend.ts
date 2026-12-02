class parent1 {
    land() : void {console.log('12Acres');}
    cash() : void {console.log('1CR');}
    gold() : void {console.log('1KG');}
}
class child1 extends parent1 {
    land(): void {console.log('13Acres');}
    cash(): void {console.log('1CR');}
    gold(): void {console.log('1.2KG');}
}
const ext = new child1();
ext.land();
ext.cash();
ext.gold();