import type { RequestHandler } from "express";
import { prisma } from "../libs/prisma.js";

export const healthRecCreate: RequestHandler = async (req, res, next) => {
    console.log("first")
  const { type, value } = req.body;
  //   const healthRecExist = await prisma.doctor.findUnique({
  //     where: { username: username },
  //   });
  const result = await prisma.healthRecord.create({
    data: { type: type, value: value },
  });
  res.json({
    success: true,
    data: {
      type,
      value,
    },
  });
};

export const healthRecUpdate: RequestHandler = async (req, res, next) => {
  const { id } = req.user;
  const { username, password } = req.body;
  try {
    const editUser = async (id, username, hashPassword) => {
      const result = prisma.user.update({
        where: { id: id },
        data: { username, password: hashPassword },
      });
      return result;
    };
    res.status(200).json({ message: "Profile updated", username });
  } catch (error) {
    next(error);
  }
};
