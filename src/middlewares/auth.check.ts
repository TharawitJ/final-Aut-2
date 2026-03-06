import jwt from "jsonwebtoken";
import type { RequestHandler } from "express";
import CreateHttpError from "http-errors";
import { prisma } from "../libs/prisma.js";

export const authDocChecker: RequestHandler = async (req, res, next) => {
  try {
    const headAuthorize = req.headers.authorization;
    if (!headAuthorize) {
      throw next(CreateHttpError[401](`Unauthorization`));
    }
    console.log("Doc authorization");
    const token = headAuthorize.split(" ")[1];
    const payload = jwt.verify(token!, process.env.JWT_SECRET_DOCTOR!, {
      algorithms: ["HS256"],
    });
    const {id}=payload
    const doc = await prisma.doctor.findFirst({ where: { id: id } });
    req.doctor=doc
    next()
  } catch (error) {
    next(error);
  }
};

export const authUserChecker: RequestHandler = async (req, res, next) => {
  try {
    const headAuthorize = req.headers.authorization;
    if (!headAuthorize) {
      throw next(CreateHttpError[401](`Unauthorization`));
    }
    console.log("User authorization");
    const token = headAuthorize.split(" ")[1];
    const payload = jwt.verify(token!, process.env.JWT_SECRET_USER!, {
      algorithms: ["HS256"],
    });
    const {id}=payload
    const user = await prisma.user.findFirst({ where: { id: id } });
        req.user=user
    next()
  } catch (error) {
    next(error);
  }
};