//Tasks

function box7(callbackname : ()=> void) {
    setTimeout(() => {
        console.log('loading');
        callbackname();
    }, 5000);
}
function box8(callbackname : ()=> void) {
    setTimeout(() => {
        console.log('loading successful');
        callbackname();
    }, 1000);
}
function box9(callbackname : ()=> void) {
    setTimeout(() => {
        console.log('loading successful 2');
        callbackname();
    }, 1000);
}

box7(()=>{box8(()=>{box9(()=>{})})});