const express = require("express");
const cors = require("cors");

const itemroutes = require("./src/routes/item.routes");

const app = express();

app.use(cors()); 
app.use(express.json());

app.use(itemroutes);

app.listen(3000,() =>{
    console.log("Servidor Online na porta 3000");
});