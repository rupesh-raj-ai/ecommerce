const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const jwt = require('jsonwebtoken');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'rajrupesh824143@gmail.com',
        pass: '123456789'
    }
});

const app = express();
const PORT = 3000;
const cart = new Map();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/api/cart', (req, res) => {
  const items = Array.from(cart, ([productId, quantity]) => ({ productId, quantity }));
  const count = items.reduce((total, item) => total + item.quantity, 0);

  res.json({ count, items });
});

app.post('/api/cart', (req, res) => {
  const { productId } = req.body;

  if (!Number.isInteger(productId) || productId < 1) {
    return res.status(400).json({ error: 'productId must be a positive integer' });
  }

  const quantity = (cart.get(productId) || 0) + 1;
  cart.set(productId, quantity);

  const count = Array.from(cart.values()).reduce((total, itemQuantity) => total + itemQuantity, 0);
  res.status(201).json({ count, item: { productId, quantity } });
});

const otpStore={}
let otp;
app.post("/send-otp",async(req,res)=>{
    const {email}=req.body;
    otp=Math.floor(100000 + Math.random() * 900000);
    otpStore[email]=otp;
    console.log(otpStore)
    await transporter.sendMail({
        from:"kromkar56@gmail.com",
        to:"kromthakur2004@gmail.com",
        subject:"OTP for verification",
        html:`<p>Your OTP for verification is <b>${otp}</b></p>` 
    })
    res.json({message:"OTP sent successfully",otp:otp})
})


app.post("/verify-otp",async(req,res)=>{
    const {email,enteredOtp}=req.body;

    if(enteredOtp===otpStore[email]){
        await transporter.sendMail({
            from:"kromkar56@gmail.com",
            to:"kromthakur2004@gmail.com",
            subject:"OTP Verified",
            html:`<p>Your OTP has been verified successfully.</p>`
        })
        const token=jwt.sign({email:email},"ecommerce_secret_key",{expiresIn:"1h"})
        res.json({message:"OTP verified successfully",token:token})
    
    }else{
        res.json({message:"Invalid OTP"})
    }
})


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});