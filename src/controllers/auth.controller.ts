import bcrypt from "bcrypt";
import type { RequestHandler } from "express";
import CreateHttpError from "http-errors";
import {prisma} from "../libs/prisma.js";
import jwt from "jsonwebtoken"
// Auth Doc
export const registerDoc: RequestHandler = async (req, res, next) => {
  const { username, password, specialization } = req.body;
  const doctorExist = await prisma.doctor.findUnique({
    where: { username: username },
  });
  if (doctorExist) {
    return next(
      CreateHttpError[409](`${username} this Doctor username already register`),
    );
  }
  // hash password
  const hashPassword = await bcrypt.hash(password, 5);
  //  register insert data to table
  const result = await prisma.doctor.create({
    data: { username: username, password: hashPassword ,specialization:specialization},
  });
  res.json({
    success: true,
    message: "Doctor registered successfully",
    data: {
      username: username,
      specialization: specialization,
    },
  });
};

export const loginDoc: RequestHandler = async (req, res, next) => {
  const { username, password, specialization } = req.body;
  if (!username.trim()||!password.trim()){
    return next(CreateHttpError[400]("Username or password are required"))
  }
  const DocExist = await prisma.doctor.findUnique({where:{username:username}})

if (!DocExist){
  return next(CreateHttpError[409](`Doctor username : ${username} not registered`))
}
const pwCorrect = await bcrypt.compare(password,DocExist.password);
if (!pwCorrect){
  return next(CreateHttpError[409](`Username or Password not correct`))
}
// give token 
const payload ={id:DocExist.id,username:DocExist.username}
const docToken =jwt.sign(payload,process.env.JWT_SECRET_DOCTOR!,{
  algorithm:"HS256",
  expiresIn:"1d"
})
res.json({
  "doctor login success": true,
  "token": docToken,
  "doctor": {
    "id":DocExist!.id,
    "username": username,
    "specialization": specialization
  }
});
};


// Auth User
export const registerUser: RequestHandler = async (req, res, next) => {
  const { username, password } = req.body;
  const userExist = await prisma.user.findUnique({
    where: { username: username },
  });
  if (userExist) {
    return next(
      CreateHttpError[409](`${username} : this username already register`),
    );
  }
  // hash password
  const hashPassword = await bcrypt.hash(password, 5);
  //   insert data to DB
  const result = await prisma.user.create({
    data: { username: username, password: hashPassword },
  });
  res.json({
    success: true,
    message: "Username registered successfully",
    data: {
      username: username,
    },
  });
};

export const loginUser: RequestHandler = async (req, res, next) => {
  const { username, password} = req.body;
  if (!username.trim()||!password.trim()){
    return next(CreateHttpError[400]("Username or password are required"))
  }
  const userExist = await prisma.user.findUnique({where:{username:username}})

if (!userExist){
  return next(CreateHttpError[409](`username : ${username} not registered`))
}
const pwCorrect = await bcrypt.compare(password,userExist.password);
if (!pwCorrect){
  return next(CreateHttpError[409](`Username or Password not correct`))
}
// give token 
const payload ={id:userExist.id,username:userExist.username}
const userToken =jwt.sign(payload,process.env.JWT_SECRET_USER!,{
  algorithm:"HS256",
  expiresIn:"1d"
})

res.json({
  "user login success": true,
  "token": userToken,
  "user": {
    "id": userExist.id,
    "username": username
  }
});
};
