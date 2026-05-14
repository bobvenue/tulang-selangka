const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use(express.static("public"));

let users = [];

/* REGISTER */
app.post("/register",(req,res)=>{

  const {nama,password} = req.body;

  const userExists =
  users.find(
    user => user.nama === nama
  );

  if(userExists){

    return res.json({
      message:"User sudah ada"
    });

  }

  users.push({
    nama,
    password
  });

  res.json({
    message:"Register berhasil"
  });

});

/* LOGIN */
app.post("/login",(req,res)=>{

  const {nama,password} = req.body;

  const user =
  users.find(
    user =>
    user.nama === nama &&
    user.password === password
  );

  if(user){

    res.json({
      success:true
    });

  }else{

    res.json({
      success:false,
      message:"Login gagal"
    });

  }

});

app.listen(3000,()=>{

  console.log(
    "Server running on http://localhost:3000"
  );

});
let nama = localStorage.getItem("nama");

if (nama) {
  document.getElementById("username").innerText = nama;
}