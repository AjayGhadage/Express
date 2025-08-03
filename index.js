const express = require("express");
const app=express();

console.dir(app);
let port = 3000;

app.listen(port,()=>{
    console.log(`app is listening on this port ${port}`);
})

app.use((req, res) => {
    console.log("request received");

})

app.get("/apple",(req,res) => {
    res.send ("you contacted root path")});

app.get("/banana",(req,res) => {
    res.send("you contacted root path")});

app.get("/orange",(req,res) => {
    res.send("you contacted root path")});