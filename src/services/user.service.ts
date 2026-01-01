import { createUserInDB, getUsersFromDB } from "../models/user.model";


export const getAllUsersService = async () => {
  return await getUsersFromDB();
};

export const createUserService = async (name: string, email: string) => {
  return await createUserInDB(name, email);
};
