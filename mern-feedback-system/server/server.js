
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/feedbackdb")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const Feedback = mongoose.model("Feedback",{
  name:String,
  message:String
});

app.get("/",(req,res)=>{
  res.send("Feedback System Backend Running");
});

app.get("/feedback", async(req,res)=>{
  const feedback = await Feedback.find();
  res.json(feedback);
});

app.post("/feedback", async(req,res)=>{
  const fb = new Feedback(req.body);
  await fb.save();
  res.json(fb);
});

app.listen(5000,()=>console.log("Server running on port 5000"));
