// crypto-demo.js
// Node.js crypto module – all important use-cases in one file

const crypto = require("crypto");

// 1️⃣ Hashing (passwords, data integrity)
const password = "mySecretPassword";
const hash = crypto.createHash("sha256").update(password).digest("hex");
console.log("SHA256 Hash:", hash);

// 2️⃣ Salted Hash (recommended for passwords)
const salt = crypto.randomBytes(16).toString("hex");
const saltedHash = crypto
  .createHash("sha256")
  .update(password + salt)
  .digest("hex");

console.log("Salt:", salt);
console.log("Salted Hash:", saltedHash);

// 3️⃣ HMAC (message authentication)
const hmac = crypto
  .createHmac("sha256", "secret-key")
  .update("important-data")
  .digest("hex");

console.log("HMAC:", hmac);

// 4️⃣ Random token (JWT secret, reset token)
const token = crypto.randomBytes(32).toString("hex");
console.log("Random Token:", token);

// 5️⃣ Encryption & Decryption (AES)
const algorithm = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update("Sensitive Data", "utf8", "hex");
encrypted += cipher.final("hex");

console.log("Encrypted:", encrypted);

const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, "hex", "utf8");
decrypted += decipher.final("utf8");

console.log("Decrypted:", decrypted);

/*
INTERVIEW SUMMARY:
- Hashing → one-way (passwords)
- Encryption → two-way (data protection)
- HMAC → message integrity + authentication
- randomBytes → secure tokens
- crypto uses libuv thread pool
*/
