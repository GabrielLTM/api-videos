import connection from './db.js';

// Função principal assíncrona para poder usar await
async function createTable() {
  console.log("Iniciando criação da tabela...");
  try {
    // 1. Await espera a query ser executada
    await connection.query(`
      CREATE TABLE IF NOT EXISTS videos (
        id VARCHAR(255)PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description VARCHAR(255),
        duration INT NOT NULL
      );
    `);
    console.log('Tabela "videos" criada ou já existente.');

  } catch (error) {
    // 2. Captura qualquer erro que aconteça durante a query
    console.error('Erro ao criar a tabela:', error);

  } finally {
    // 3. O bloco finally garante que a conexão será encerrada,
    //    independentemente de ter dado erro ou não.
    if (connection) {
      await connection.end();
      console.log('Conexão com o banco de dados encerrada.');
    }
  }
}

// Executa a função
createTable();