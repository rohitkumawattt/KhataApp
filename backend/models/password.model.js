import mongoose from "mongoose";

const passwordSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    username: {
        type: String,
        required: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        default: "Social",
        trim: true,
    },
}, {
    timestamps: true,
});

passwordSchema.index({ userId: 1, createdAt: -1 });

const Password = mongoose.model("Password", passwordSchema);
export default Password;
