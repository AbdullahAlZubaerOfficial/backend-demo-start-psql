import { Router } from "express";
import { createUser, getUsers } from "../controllers/user.controller";

const router = Router();

router.get("/all-users", getUsers);
router.post("/new-user",createUser);

export default router;
