// promise
//Syntax
// return new Promise<void>((resolve, reject) => {})

// function go() : Promise<string>{
//     return new Promise<string>((resolve, reject) => {
//         setTimeout(() => {
//             resolve("I'm going to the shop");
//         }, 5000);
//     })
// }
// function buy() : Promise<string>{
//     return new Promise<string>((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Buying the product");
//         }, 2000);
//     })
// }
// function change() : Promise<string>{
//     return new Promise<string>((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Collected the change");
//         }, 1000);
//     })
// }
// function back() : Promise<string>{
//     return new Promise<string>((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Reached back home");
//         }, 5000);
//     })
// }

// go()
// .then(valuename => {console.log(valuename); return buy()})
// .then(valuename => {console.log(valuename); return change()})
// .then(valuename => {console.log(valuename); return back()})
// .then(valuename => {console.log(valuename);})

// ______________________________________________________________________________________________________________________________

function go1() : Promise<string>{
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            let goo : boolean = true;
            if (goo){
                resolve("I'm going to the shop");
            }
            else{
                reject("I'm not going to the shop");
            }
        }, 5000);
    })
}
function buy1() : Promise<string>{
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            let buyy : boolean = true;
            if (buyy){
                resolve("Buying the product");
            }
            else{
                reject("Not buying the product");
            }
        }, 2000);
    })
}
function change1() : Promise<string>{
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            let changee : boolean = false;
            if (changee){
                resolve("Collected the change");
            }
            else{
                reject("Forgot to collect the change");
            }
        }, 1000);
    })
}
function back1() : Promise<string>{
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            let backk : boolean = true;
            if (backk){
                resolve("Reached back home");
            }
            else{
                reject("Not reached home");
            }
        }, 5000);
    })
}

// go1()
// .then(valuename => {console.log(valuename); return buy1()})
// .then(valuename => {console.log(valuename); return change1()})
// .catch(valuename => {console.log(valuename); return back1()})
// .then(valuename => {console.log(valuename);})

async function block1() {
    try {
        const a1 = await go1();
        console.log(a1);
        const b1 = await buy1();
        console.log(b1);
        const c1 = await change1();
        console.log(c1);
        const d1 = await back1();
        console.log(d1);
    } catch (abcd) {
        console.log(abcd);
        
    }
}
block1();