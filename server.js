const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require('./Routes/authRoutes')
const cors = require("cors");
const app = express();


app.use(express.json())
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
connectDB();

app.use("/api/auth", authRoutes);
app.get("/",(req,res)=>{
    res.send("otp based login app");
})

app.listen(process.env.PORT,()=>{
    console.log(`server runs on PORT- ${process.env.PORT}`)
})