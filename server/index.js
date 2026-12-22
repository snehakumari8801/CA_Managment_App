const express = require("express");
const cors = require("cors");
require("dotenv").config()

const app = express();
app.use(express.json());

let port = process.env.PORT || 5000
app.listen(port, ()=>{
    console.log(`App is running on ${port}`)
})