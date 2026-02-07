 const express = require("express");
 const chalk = require("chalk")
 const app= express()
  app.listen(3000,()=>{
    console.log(chalk.bgBlueBright((`Server is running http://localhost:3000`)))
  })
  app.get("/user",(req,res)=>{
    res.send("user is connected ")
  })