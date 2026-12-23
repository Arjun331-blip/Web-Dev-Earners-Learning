// console.log(process);
// console.log(process.version);   // node.js process.version

// console.log(process.pid);  // it is a process id of a program

// console.log(process.platform); // for window -> win32 nad for macOS -> darwin

// console.log(process.uptime());  // seconds since process it start

// setTimeout(() => {
//     console.log(process.uptime());  // seconds since process it started
// }, 2000);

// console.log(process.versions);
// console.log(process.arch);
// console.log(process.argv);

// let name = process.argv[2];
// console.log(`Hii, ${name}`);


let num1 = Number(process.argv[2]);
let num2 = Number(process.argv[3]);
console.log(`add : ${num1 + num2}`);