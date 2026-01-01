import { Request, Response } from "express";
import { fetchUsers } from "../services/user.service";


export const getUsers = async (_req: Request, res: Response) => {
  const users = await fetchUsers();

  res.status(200).json({
    success: true,
    data: users,
  });
};
