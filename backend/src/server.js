import app from "./index.js";
import db from "./configs/db.js";
import bcrypt from "bcrypt";

const PORT = 5000;

const hashAdminPassword = async () => {
    const [users] = await db.query(
        "SELECT * FROM users WHERE username = 'admin'",
    );
    if (users.length > 0) {
        const user = users[0];
        if (user.password === "superadmin1758") {
            const hashed = await bcrypt.hash("superadmin1758", 10);
            await db.query("UPDATE users SET password = ? WHERE id = ?", [
                hashed,
                user.id,
            ]);
            console.log("Password admin berhasil di-hash.");
        }
    }
};

app.listen(PORT, async () => {
    await hashAdminPassword();
    console.log(`Server running on http://localhost:${PORT}`);
});
