import type { RequestHandler } from "express";
import { authUserChecker } from "../middlewares/auth.check.js";
import bcrypt from "bcrypt";
import { prisma } from "../libs/prisma.js";

export const userGetMe: RequestHandler = async (req, res) => {
  const { id, username } = req.user;
  res.json({
    id: id,
    username: username,
  });
};

export const userUpdate: RequestHandler = async (req, res, next) => {
  const { id } = req.user;
  const { username, password} = req.body;
  try {
    const hashPassword = await bcrypt.hash(password, 5);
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
