const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let ships = require("./public/ships.json");
let euros = require("./public/euros.json");
let shinkansen = require("./public/shinkansen.json");

app.get("/", (req, res) => {
  res.render('home');
});

app.get("/ships",(req,res) =>{
  res.render('ships',{data:ships});
});

app.get("/ships/delete",(req,res) =>{
  res.render('ships_delete',{data:ships});
});

app.get("/euros",(req,res) =>{
  res.render('euros',{data:euros});
});

app.get("/shinkansen",(req,res) =>{
  res.render('shinkansen',{data:shinkansen});
});

app.get("/ships/create", (req, res) => {
  res.render('ships_new');
});

app.get("/ships/:number",(req,res) =>{
  const number = req.params.number;
  const detail = ships[number];
  res.render('ships_detail',{data:detail, number:number});
});

app.get("/ships/:number/delete", (req, res) => {
  ships.splice( req.params.number, 1 );
  res.redirect('/ships' );
});

app.post("/ships", (req, res) => {
  console.log(req.body);
  const name = req.body.name;
  const type = req.body.type;
  const classes = req.body.class;
  const launched = req.body.launched;
  const commisioned = req.body.commisioned;
  const displacement = req.body.displacement;
  const shp = req.body.shp;
  const explanation = req.body.explanation;
  ships.push( { "name":name, "type":type, "class":classes, "launched":launched, "commisioned":commisioned, "displacement":displacement, "shp":shp, "explanation":explanation } );
  console.log( ships );
  res.render('ships', {data: ships} );
});

app.get("/ships/:number/edit", (req, res) => {
  const number = req.params.number;
  const detail = ships[ number ];
  res.render('ships_edit', {data: detail,number: number} );
});

// Update
app.post("/ships/:number/update", (req, res) => {
  ships[req.params.number].code = req.body.code;
  ships[req.params.number].name = req.body.name;
  ships[req.params.number].class = req.body.class;
  ships[req.params.number].commisioned = req.body.commisioned;
  ships[req.params.number].displacement = req.body.displacement;
  ships[req.params.number].shp = req.body.shp;
  ships[req.params.number].explanation = req.body.explanation;
  console.log( ships );
  res.redirect('/ships' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));