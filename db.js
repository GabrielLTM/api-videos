import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

console.log('Nome do root', process.env.DB_USER);

const dbConfig = {
  host: process.env.HOST,  
  user: process.env.DB_USER,       
  password: process.env.PASSWORD,
  database: process.env.DATABASE 
};

// Conectando
let connection;
try {
    connection = await mysql.createConnection(dbConfig);
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
} catch (error) {
    console.error('Falha ao conectar com o banco de dados:', error);
}


export default connection;
