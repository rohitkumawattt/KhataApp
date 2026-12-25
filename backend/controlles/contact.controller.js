import Contact from "../models/contact.model.js";
import User from "../models/user.model.js";
import { sendContactNotificationEmail } from "../utils/sendMail.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// create send msg controller (supports both public visitors and authenticated users)
export const sendMessage = async (req, res) => {
    try {
        const rawName = req.body?.name;
        const rawEmail = req.body?.email;
        const rawSubject = req.body?.subject;
        const rawMessage = req.body?.message;

        const name = typeof rawName === "string" ? rawName.trim() : "";
        const subject = typeof rawSubject === "string" ? rawSubject.trim() : "";
        const message = typeof rawMessage === "string" ? rawMessage.trim() : "";

        let resolvedEmail = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";
        let userId = null;

        if (req.user) {
            userId = req.user._id;
            if (!resolvedEmail) {
                resolvedEmail = req.user.email;
            }
        } else if (req.userId) {
            const findUser = await User.findById(req.userId);
            if (findUser) {
                userId = findUser._id;
                if (!resolvedEmail) {
                    resolvedEmail = findUser.email;
                }
            }
        }

        if (!name || !resolvedEmail || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email, subject, and message are required.",
                error: "Name, email, subject, and message are required.",
            });
        }

        if (!EMAIL_REGEX.test(resolvedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address.",
                error: "Please provide a valid email address.",
            });
        }

        if (name.length > 100 || subject.length > 150 || message.length > 2000) {
            return res.status(400).json({
                success: false,
                message: "Input exceeds maximum allowed length.",
                error: "Input exceeds maximum allowed length.",
            });
        }

        if (message.length < 10) {
            return res.status(400).json({
                success: false,
                message: "Message must be at least 10 characters long.",
                error: "Message must be at least 10 characters long.",
            });
        }

        const contact = await Contact.create({
            userId,
            name,
            email: resolvedEmail,
            subject,
            message,
        });

        // Forward message to support inbox without blocking DB response if email provider is unconfigured
        const mailResult = await sendContactNotificationEmail({
            name,
            email: resolvedEmail,
            subject,
            message,
        });

        return res.status(201).json({
            success: true,
            message: "Message sent successfully! We will get back to you soon.",
            emailForwarded: mailResult.sent,
            contact,
        });
    } catch (error) {
        console.error("Send Contact Message Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: "Internal Server Error",
        });
    }
};

// get all contacts controller
export const getAllContacts = async (req, res) => {
    try {
        const allMsg = await Contact.find();

        return res.status(200).json({ success: true, message: "Messages fetched successfully", allMsg });
    } catch (error) {
        // console.log("error from get all contacts controller " + error.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

// get msg by user
export const getUserContact = async (req, res) => {
    try {
        const userCont = await Contact.find({ userId: req.userId }).sort({ createdAt: -1 });
        return res.status(200).json({ success: true, message: "Messages fetched successfully", userCont });
    } catch (error) {
        // console.log("error from get user contact controller " + error.message);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// update user contact msg
export const updateContactMsg = async (req, res) => {
    try {
        const { _id } = req.params;

        const { name, message, subject } = req.body;
        if (!name || !message || !subject) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const findUser = await User.findById(req.userId);

        if (!findUser) {
            return res.status(404).json({ error: "User not found" });
        }
        const contact = await Contact.findByIdAndUpdate(_id, {
            name,
            email: findUser.email,
            message,
            subject
        }, { new: true });
        return res.status(200).json({ success: true, message: "Message updated successfully", contact });
    } catch (error) {
        // console.log("error from update contact msg controller " + error.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

// delate contact msg
export const deleteContactMSg = async (req, res) => {
    try {
        const { _id } = req.params;
        await Contact.findByIdAndDelete(_id);
        return res.status(200).json({ success: true, message: "Message deleted successfully" });
    } catch (error) {
        // console.log("error from delete contact msg controller " + error.message);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}
