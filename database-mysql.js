import { randomUUID } from "node:crypto"
import connection from "./db.js";

export class DatabaseMysql {

    async create(video) {
        const videoId = randomUUID();

        const { title, description, duration } = video;

        await connection.query(`INSERT INTO videos (id, title, description, duration) VALUES (?, ?, ?, ?)`,
  [videoId, title, description, duration])
    }

    async list(search){
        let videos
        
        if (search) {
            [videos] = await connection.query(`SELECT * FROM videos WHERE title LIKE ?`, [`%${search}%`]);
        } else {
            [videos] = await connection.query(`SELECT * FROM videos`);
        }

        return videos
    }

    async update(id, video){

        const { title, description, duration } = video;

        await connection.query(`UPDATE videos SET title = ?, description = ?, duration = ? WHERE id = ?`,
        [title, description, duration, id]);
    }

    async delete(id) {

        await connection.query(`DELETE FROM videos WHERE id = ?`, [id]);

    }
}