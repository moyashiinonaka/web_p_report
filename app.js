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

app.get("/euros/delete",(req,res) =>{
  res.render('euros_delete',{data:euros});
});

app.get("/shinkansen",(req,res) =>{
  res.render('shinkansen',{data:shinkansen});
});

app.get("/shinkansen/delete",(req,res) =>{
  res.render('shinkansen_delete',{data:shinkansen});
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
  ships[req.params.number].type = req.body.type;
  ships[req.params.number].class = req.body.class;
  ships[req.params.number].launched = req.body.launched;
  ships[req.params.number].commisioned = req.body.commisioned;
  ships[req.params.number].displacement = req.body.displacement;
  ships[req.params.number].shp = req.body.shp;
  ships[req.params.number].explanation = req.body.explanation;
  console.log( ships );
  res.redirect('/ships' );
});

// ここからeuros

app.get("/euros/create", (req, res) => {
  res.render('euros_new');
});

app.get("/euros/:number",(req,res) =>{
  const number = req.params.number;
  const detail = euros[number];
  res.render('euros_deteil',{data:detail, number:number});
});

app.get("/euros/:number/delete", (req, res) => {
  euros.splice( req.params.number, 1 );
  res.redirect('/euros' );
});

app.post("/euros", (req, res) => {
  console.log(req.body);
  const name = req.body.name;
  const regione = req.body.regione;
  const captales = req.body.captal;
  const language = req.body.language;
  const anthem = req.body.anthem;
  const EU = req.body.EU;
  const currency = req.body.currency;
  const explanation = req.body.explanation;
  euros.push( { "name":name, "regione":regione, "captal":captales, "language":language, "anthem":anthem, "EU":EU, "currency":currency, "explanation":explanation } );
  console.log( euros );
  res.render('euros', {data: euros} );
});

app.get("/euros/:number/edit", (req, res) => {
  const number = req.params.number;
  const detail = euros[ number ];
  res.render('euros_edit', {data: detail,number: number} );
});

// Update
app.post("/euros/:number/update", (req, res) => {
  euros[req.params.number].name = req.body.name;
  euros[req.params.number].regione = req.body.regione;
  euros[req.params.number].captal = req.body.captal;
  euros[req.params.number].anthem = req.body.anthem;
  euros[req.params.number].EU = req.body.EU;
  euros[req.params.number].currency = req.body.currency;
  euros[req.params.number].language = req.body.language;
  euros[req.params.number].explanation = req.body.explanation;
  console.log( euros );
  res.redirect('/euros' );
});

// ここからshinkansen

app.get("/shinkansen/create", (req, res) => {
  res.render('shinkansen_new');
});

app.get("/shinkansen/:number",(req,res) =>{
  const number = req.params.number;
  const detail = shinkansen[number];
  res.render('shinkansen_detail',{data:detail, number:number});
});

app.get("/shinkansen/:number/delete", (req, res) => {
  shinkansen.splice( req.params.number, 1 );
  res.redirect('/shinkansen' );
});

app.post("/shinkansen", (req, res) => {
  console.log(req.body);
  const name = req.body.name;
  const sta_point = req.body.sta_point;
  const end_pointes = req.body.end_point;
  const regione = req.body.regione;
  const way_point = req.body.way_point;
  const situation = req.body.situation;
  shinkansen.push( { "name":name, "sta_point":sta_point, "end_point":end_pointes, "regione":regione, "way_point":way_point, "situation":situation } );
  console.log( shinkansen );
  res.render('shinkansen', {data: shinkansen} );
});

app.get("/shinkansen/:number/edit", (req, res) => {
  const number = req.params.number;
  const detail = shinkansen[ number ];
  res.render('shinkansen_edit', {data: detail,number: number} );
});

// Update
app.post("/shinkansen/:number/update", (req, res) => {
  shinkansen[req.params.number].name = req.body.name;
  shinkansen[req.params.number].sta_point = req.body.sta_point;
  shinkansen[req.params.number].end_point = req.body.end_point;
  shinkansen[req.params.number].end_regione = req.body.regione;
  shinkansen[req.params.number].way_point = req.body.way_point;
  shinkansen[req.params.number].situation = req.body.situation;

  console.log( shinkansen );
  res.redirect('/shinkansen' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));