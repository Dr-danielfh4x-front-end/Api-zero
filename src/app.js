import express from 'express';
import cors from 'cors';
import { conn } from './config/sequelize.js';

//IMPORTAR TABELAS
//IMPORTAR ROTAS

try {
    await conn.authenticate();
    console.log('Conectado ao banco de dados com sucesso!');
    await conn.sync({ force: true });
    console.log("todos os modelos foram sincronizados com sucesso!");
} catch (error) {
    console.error('Não foi possível conectar ao banco de dados:', error);
}

const app = express();

app.use(
    cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT' , 'DELETE'],
        credentials: true,
    })
);
app.use(express.json())

conn
.sync()
.then(() => {
    console.log("conexão com banco de dados realizada com sucesso!")
})
.catch(() => {
    console.log("erro ao conectar ao banco de dados!")
})

export default app;