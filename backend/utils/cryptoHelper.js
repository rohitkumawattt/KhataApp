import crypto from "crypto";

const IV_LENGTH = 16;

// Derive an exact 32-byte AES-256 key from configured secret
const getEncryptionKey = () => {
    const rawSecret =
        process.env.VAULT_SECRET_KEY ||
        process.env.SECRET_KEY ||
        process.env.JWT_ACCESS_SECRET;

    if (!rawSecret) {
        throw new Error("Vault encryption secret is not configured.");
    }

    return crypto.createHash("sha256").update(String(rawSecret)).digest();
};

export const encryptText = (text) => {
    const key = getEncryptionKey();
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
    const encrypted = Buffer.concat([cipher.update(String(text), "utf8"), cipher.final()]);
    return `${iv.toString("hex")}:${encrypted.toString("hex")}`;
};

export const decryptText = (encryptedText) => {
    if (!encryptedText || typeof encryptedText !== "string" || !encryptedText.includes(":")) {
        return encryptedText || "";
    }

    const key = getEncryptionKey();
    const parts = encryptedText.split(":");
    const ivHex = parts.shift();
    const encryptedHex = parts.join(":");

    const iv = Buffer.from(ivHex, "hex");
    const encrypted = Buffer.from(encryptedHex, "hex");

    const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    return decrypted.toString("utf8");
};
