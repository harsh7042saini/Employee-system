import express from "express";
import {
    createUser,
    getUser,
    updateUser,
    deleteUser,
} from "../controllers/employeeController.js";

const router = express.Router();

router.post("/createUser", createUser);
router.get("/getUser", getUser);
router.put("/updateUser/:userId", updateUser);
router.delete("/deleteUser/:userId", deleteUser);

export default router;