// settimeout
// syntax
//setTimeout(() => {}, timeout);

//Asynchronous

function box1() : void {
    setTimeout(() => {
        console.log('loading');
    }, 5000);
}
function box2() : void {
    setTimeout(() => {
        console.log('loading successful');
    }, 1000);
}
box1();
box2();

//Synchronous

function box3() : void {
    setTimeout(() => {
        console.log('loading');
    }, 2000);
}
function box4() : void {
    setTimeout(() => {
        console.log('loading successful');
    }, 4000);
}
box3();
box4();

//callback

function box5(callbackname : ()=> void) {
    setTimeout(() => {
        console.log('loading');
        callbackname();
    }, 5000);
}
function box6(callbackname : ()=> void) {
    setTimeout(() => {
        console.log('loading successful');
        callbackname();
    }, 1000);
}
box5(()=>{box6(()=>{})});