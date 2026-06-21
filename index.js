// let a = 3;
// console.log(a);

// const express = require('express');

// const server = express();

// console.log('ello')
// console.log('ello')
// server.listen(8080);


const http = require("http");

const server = http.createServer((req,res)=>{
    res.end("<h1>hello world</h1>");
});

server.listen(8080,()=>{
});