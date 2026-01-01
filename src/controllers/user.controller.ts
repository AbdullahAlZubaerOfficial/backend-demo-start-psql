import { Request, Response, NextFunction } from "express";
import {
  getAllUsersService,
  createUserService,
} from "../services/user.service";

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await getAllUsersService();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email } = req.body;
    console.log("from request",{email , name})
    const user = await createUserService(name, email);
    console.log( "from database ", user)
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};
