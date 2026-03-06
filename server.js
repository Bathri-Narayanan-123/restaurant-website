const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./data.json";

/* GET MENU */

app.get("/menu", (req, res) => {

const data = JSON.parse(fs.readFileSync(DATA_FILE));
res.json(data.menu);

});

/* ADD FOOD (ADMIN) */

app.post("/add-food", (req, res) => {

const data = JSON.parse(fs.readFileSync(DATA_FILE));

const newFood = {
id: Date.now(),
name: req.body.name,
price: req.body.price
};

data.menu.push(newFood);

fs.writeFileSync(DATA_FILE, JSON.stringify(data,null,2));

res.json({message:"Food added"});

});

/* RESERVATION */

app.post("/reserve", (req,res)=>{

const data = JSON.parse(fs.readFileSync(DATA_FILE));

data.reservations.push(req.body);

fs.writeFileSync(DATA_FILE, JSON.stringify(data,null,2));

res.json({message:"Reservation saved"});

});

/* ORDER FOOD */

app.post("/order",(req,res)=>{

const data = JSON.parse(fs.readFileSync(DATA_FILE));

data.orders.push(req.body);

fs.writeFileSync(DATA_FILE, JSON.stringify(data,null,2));

res.json({message:"Order placed"});

});

app.listen(5000, () => {

console.log("Server running on http://localhost:5000");

});