const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

let ships = require("./public/ships.json");
let euros = require("./public/euros.json");
let shinkansen = require("./public/shinkansen.json");

app.get("/", (req, res) => {
  res.render('home');
});

app.get("/ships",(req,res) =>{
  res.render('ships',{data:ships});
});

app.get("/euros",(req,res) =>{
  res.render('euros',{data:euros});
});

app.get("/shinkansen",(req,res) =>{
  res.render('shinkansen',{data:shinkansen});
});

app.get("/ships/:number",(req,res) =>{
  const number = req.params.number;
  const detail = ships[number];
  res.render('ships_detail',{data:detail});
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));