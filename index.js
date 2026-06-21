// let a = 3;
// console.log(a);

// const express = require('express');

// const server = express();

// console.log('ello')
// console.log('ello')
// server.listen(8080);


const http = require("http");
const fs = require("fs");
const index = fs.readFileSync("index.html", "utf-8");
const data = fs.readFileSync("data.json", "utf-8");

const server = http.createServer((req,res)=>{
    // res.setHeader("Content-Type","text/html");
    res.setHeader('content-type','application/json');
    // res.end(index);
    res.end(data);
});

server.listen(8080,()=>{
});