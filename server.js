const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
mongoose.connect(process.env.MONGO_URL)
    .then(()=> console.log("DB Connected"))
    .catch(err=> console.log(err));
const User = mongoose.model("User", {
    email: String,
    password: String
});
app.post("register", async(req, res)=>{
    const { email, password} = req.body;
    const user= await user.findOne({email});
    if(user) return res.json({msg: "User exists"})
    const hash = await bcrypt.hash(password, 10);
    
      await User.create({ email, password: hash });
    
      res.json({ msg: "Registered" });
    });

app.post("/login", async (req, res) => {
      const { email, password } = req.body;
    
      const user = await User.findOne({ email });
      if (!user) return res.json({ msg: "User not found" });
    
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.json({ msg: "Wrong password" });
    
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    
      res.json({ msg: "Login success", token });
    });
const auth = (req, res, next) => {
      const token = req.header("Authorization");
      if (!token) return res.json({ msg: "Access Denied" });
    
      try {
        const data = jwt.verify(token, process.env.JWT_SECRET);
        req.user = data;
        next();
      } catch {
        res.json({ msg: "Invalid Token" });
      }
    };
app.get("/profile", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});

app.listen(5000, () => console.log("Server running"));