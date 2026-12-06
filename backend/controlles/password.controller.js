import mongoose from "mongoose";
import Password from "../models/password.model.js";
import { encryptText, decryptText } from "../utils/cryptoHelper.js";

const formatPasswordEntry = (item) => {
    let decrypted = "";
    try {
        decrypted = decryptText(item.password);
    } catch {
        decrypted = "";
    }

    return {
        _id: item._id,
        title: item.title,
        username: item.username,
        password: decrypted,
        category: item.category,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
    };
};

// Save a new password entry
export const addPassword = async (req, res) => {
    try {
        const title = (req.body.title ?? req.body.accountName ?? "").trim();
        const username = (req.body.username ?? req.body.accountUsernameOrEmail ?? "").trim();
        const password = req.body.password ?? req.body.accountPassword ?? "";
        const category = (req.body.category ?? req.body.accountCategory ?? req.body.AccountCategory ?? "Social").trim() || "Social";

        if (!title || !username || !password) {
            return res.status(400).json({
                success: false,
                message: "Account name, username/email, and password are required.",
            });
        }

        const encryptedPassword = encryptText(password);

        const newEntry = await Password.create({
            userId: req.user._id,
            title,
            username,
            password: encryptedPassword,
            category,
        });

        return res.status(201).json({
            success: true,
            message: "Password saved securely!",
            data: formatPasswordEntry(newEntry),
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Fetch all saved passwords for logged-in user
export const getPasswords = async (req, res) => {
    try {
        const list = await Password.find({ userId: req.user._id }).sort({ createdAt: -1 });
        const formattedList = list.map(formatPasswordEntry);

        return res.status(200).json({
            success: true,
            passwords: formattedList,
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Update an existing password entry
export const updatePassword = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid password entry ID." });
        }

        const existingEntry = await Password.findOne({ _id: id, userId: req.user._id });
        if (!existingEntry) {
            return res.status(404).json({ success: false, message: "Password entry not found." });
        }

        const nextTitle = req.body.title ?? req.body.accountName;
        const nextUsername = req.body.username ?? req.body.accountUsernameOrEmail;
        const nextCategory = req.body.category ?? req.body.accountCategory ?? req.body.AccountCategory;
        const nextPassword = req.body.password ?? req.body.accountPassword;

        if (nextTitle !== undefined && nextTitle.trim() !== "") {
            existingEntry.title = nextTitle.trim();
        }
        if (nextUsername !== undefined && nextUsername.trim() !== "") {
            existingEntry.username = nextUsername.trim();
        }
        if (nextCategory !== undefined && nextCategory.trim() !== "") {
            existingEntry.category = nextCategory.trim();
        }
        if (nextPassword !== undefined && String(nextPassword).trim() !== "") {
            existingEntry.password = encryptText(String(nextPassword));
        }

        await existingEntry.save();

        return res.status(200).json({
            success: true,
            message: "Password updated successfully!",
            data: formatPasswordEntry(existingEntry),
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Delete a saved password entry
export const deletePassword = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid password entry ID." });
        }

        const deleted = await Password.findOneAndDelete({ _id: id, userId: req.user._id });

        if (!deleted) {
            return res.status(404).json({ success: false, message: "Password entry not found." });
        }

        return res.status(200).json({
            success: true,
            message: "Password deleted successfully!",
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
