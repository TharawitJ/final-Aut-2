import type { RequestHandler } from "express";
import { authUserChecker } from "../middlewares/auth.check.js";
import bcrypt from "bcrypt";
import { prisma } from "../libs/prisma.js";

export const docGetMe: RequestHandler = async (req, res) => {
  const { id, username, specialization } = req.doctor;
  res.json({
    id: id,
    username: username,
    specialization: specialization,
  });
};

export const docUpdate: RequestHandler = async (req, res, next) => {
  const { id } = req.doctor;
  const { username, password, specialization } = req.body;
  try {
    const hashPassword = await bcrypt.hash(password, 5);
    const editDoctor = async (id: any, username: any, hashPassword: any) => {
      const result = prisma.doctor.update({
        where: { id: id },
        data: {
          username,
          specialization,
        },
      });
      return result;
    };
    res
      .status(200)
      .json({
        message: "Profile updated",
        username,
        specialization: specialization,
      });
  } catch (error) {
    next(error);
  }
};
