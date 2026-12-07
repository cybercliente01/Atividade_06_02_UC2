const { Client } = require("pg"); // Importa o cliente
const db = new Client({ // Configura a conexão
 host: "127.0.0.1", // Servidor no Codespace
 port: 5432, // Porta do PostgreSQL
 user: "aluno_loja", // Usuário do banco
 password: process.env.PGPASSWORD, // Senha do terminal
 database: "loja" // Banco escolhido
}); // Finaliza a configuração
async function main() { // Função assíncrona
 try { // Tenta executar a operação
 await db.connect(); // Abre a conexão
 const r = await db.query( // Envia SQL ao banco
 "SELECT * FROM produtos ORDER BY id" // Consulta
 ); // Recebe o resultado
 console.table(r.rows); // Mostra os registros
 } catch (erro) { // Captura falhas
 console.error(erro.message); // Exibe a mensagem
 } finally { // Executa ao finalizar
 await db.end(); // Fecha a conexão
 } // Encerra o tratamento
} // Encerra a função
main(); // Inicia o programa