import express from "express";
import { createUser, deleteUser, getUsers, updateUser } from "./routes/userRoute";


const app = express();
const port = 3000;

app.use(express.json());

app.get("/users", async (req, res) => {
    try {
        const users = await getUsers();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.post("/users", async (req, res) => {
    const { id, username, email, password } = req.body;
    try {
        const user = await createUser(id, username, email, password);
        res.status(201).json(user);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.put("/users/:id", async (req, res) => {
    const { id } = req.params;
    const { username, email, password } = req.body;
    try {
        const user = await updateUser(parseInt(id), username, email, password);
        res.json(user);
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

app.delete("/users/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const user = await deleteUser(parseInt(id));
        res.json(user);
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
    

app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
});