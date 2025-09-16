const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

app.use(express.json());

const PORT = 3001;

const dbConfig = {
  host: "mysql",       
  user: "appuser",
  password: "apppass",
  database: "appdb"
};

app.get("/", (req, res) => {
  res.send("<h1>Hello world!</h1>")
});

app.get("/api/v1/cliente/:id", async (req, res) => {
  try {

    const cliente = req.body; 

    if(cliente.email == null || cliente.nome == null || cliente.celular == null){
      res.status(500).json({error: "faltou algum paramentro"})
    }
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM users");
    await connection.end();

    if(result.affectedRows > 0){
      res.json({
        message: "Cliente inserido com sucesso",
        id: result.insertId,
      });
    } else{
      res.status(500).json({error: "Falha ao inserir cliente"})
    } 
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/v1/cliente/:id", async (req, res)) => {
  try {
    const cliente = req.params.id;
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("DELETE * FROM cliente WHERE id = ?", [cliente]);
    await connection.end();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
}
}

app.listen(PORT, () => {
  console.log(`🚀 Servidor Node rodando na porta ${PORT}`);
});
