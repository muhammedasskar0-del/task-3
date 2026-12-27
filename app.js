const { resolve } = require("dns");
const express = require("express");
const app =  express();
const hbs = require("hbs");

app.set("view engine", "hbs");
const PORT = process.env.PORT || 3000;


app.get("/" , (req,res) =>{
    res.send('Hello World')
})


app.get("/weather" , (req,res) =>{
    res.render('weather',{
       if(req.query.name){
        title: "Weather",
        name: req.query.name 
        }
    })
})


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})