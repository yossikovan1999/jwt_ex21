import express from "express";
import * as userService from "../services/userService.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import HttpError from "../errors/httpError.js";

const router = express.Router();

/**
 * sign up - 
 */
router.post("/signup", async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      throw new HttpError("must supply username password.", 400);
    }

    await userService.signUp(username, password);

    return res.status(201).json({ message: "user added successfully." });
  } catch (error) {
    next(error);
  }
});


/**
 * login - 
 */
router.post("/login", async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      throw new HttpError("must supply username password.", 400);
    }
    const token = await userService.login(username, password);
    return res.json({ token: token });
  } catch (error) {
    next(error);
  }
});



export default router;
