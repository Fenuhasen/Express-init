import pool from '../db/database';

async function getUsers(){
    const res = await pool.query(`SELECT * FROM "user"`);
    return res.rows;
}

async function createUser(id: number ,username : string, email : string, password : string){
    const res = await pool.query(`INSERT INTO "user" (id,username, email, password) VALUES ($1, $2, $3, $4) RETURNING *`, [id, username, email, password]);
    return res.rows[0];
}

async function updateUser(id: number, username: string, email: string, password: string) {
    const res = await pool.query(
        `UPDATE "user" SET username = $1, email = $2, password = $3 WHERE id = $4 RETURNING *`,
        [username, email, password, id]
    );
    return res.rows[0];
}

async function deleteUser(id: number) {
    const res = await pool.query(`DELETE FROM "user" WHERE id = $1 RETURNING *`, [id]);
    return res.rows[0];
}

export { getUsers, createUser, updateUser, deleteUser };