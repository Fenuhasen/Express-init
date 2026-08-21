import pool from "../config/db";

const UserRepository = {
    getPasswordByName: async (name: string) => {
        try {
            const result = await pool.query(`SELECT password FROM "user" WHERE username like '${name}'`)
            console.log(result.rows[0].password);
            
            return result.rows[0].password;

        } catch (error) {
            console.log(error)
        }
    },
    getUsername: async (id: number) => {
        const result = await pool.query("SELECT username FROM users WHERE id = ?", [id]);
        return result.rows[0].username;
    },
    getPassword: async (id: number) => {
        const result = await pool.query("SELECT password FROM users WHERE id = ?", [id]);
        return result.rows[0].password;
    }
}

export default UserRepository;