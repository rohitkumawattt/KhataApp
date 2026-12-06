import express from "express";
import {
    addPassword,
    getPasswords,
    updatePassword,
    deletePassword,
} from "../controlles/password.controller.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/add-password", protect, addPassword);
router.get("/get-password", protect, getPasswords);
router.put("/update-password/:id", protect, updatePassword);
router.delete("/delete-password/:id", protect, deletePassword);

export default router;
