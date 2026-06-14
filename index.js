// example of module js import 
// import { sum, multiply } from './lib.js'

// example of common js import 
const lib = require('./lib.js');
const fs = require('fs');

// runs in sync 
// const txt = fs.readFileSync("demo.txt","utf-8");
// console.log(txt)

// runs Async
fs.readFile('demo.txt', 'utf-8', (er, text) => {
    console.log(text)
})

const t1 = performance.now();

console.log(lib.sum(2, 3), lib.multiply(4, 5))
const t2 = performance.now();

console.log(t1 - t2);

