import pool from "../config/database";



export interface User {
  id: number;
  name: string;
  email: string;
}

export const getUsersFromDB = async (): Promise<User[]> => {
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
};

export const createUserInDB = async (name: string, email: string) => {
  const result = await pool.query(
    "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
    [name, email]
  );
  console.log(createUserInDB,"create 21 user model");
  return result.rows[0];
};
