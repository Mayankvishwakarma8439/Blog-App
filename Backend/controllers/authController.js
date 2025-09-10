import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../models/User.js";

const signup = async (req,res)=>{
try{
const {username, email, password} =req.body;
const userExists = await User.findOne({email});
if(userExists){
    return res.status(400).json({
        message: "User already exists!"
    })
}
const hashedPass = await bcrypt.hash(password,10);
const user = await User.create({username, email , password: hashedPass});
const token = jwt.sign({id: user._id, email: user.email},process.env.JWT_SECRET,{expiresIn: "1h"})

res.status(201).json({token,user: {username:user.username,email:user.email} ,message:"User registered successfully"})
}
catch(error){
console.log(error.message)
res.status(500).json({
    message: error.message
})
}
}

const login = async (req,res)=>{
try {
    const {email, password} = req.body;
    const user = await User.findOne({email});
if(!user){
    return res.status(400).json({
        message: "Invalid credentials"
    })
}

const passCorrect = await bcrypt.compare(password, user.password);
if(!passCorrect){
    return res.status(400).json({
        message: "Password Incorrect"
    })
}
const token = jwt.sign({id: user._id, email: user.email},process.env.JWT_SECRET,{expiresIn: "1h"})
res.status(200).json({
    token,
    user:{username:user.username,email:user.email},
    message:"User signed in successfully"
})
} catch (error) {
    console.log(error.message);
    res.status(500).json({
        message: error.message
    })
}
}

export {signup , login}