const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3002;

app.get('/usuarios', (req, res) => {
    try {
        const arquivo = fs.readFileSync(
            path.join(__dirname, 'usuarios.json'),
            'utf8'
        );

        const usuarios = JSON.parse(arquivo);
        const nome = req.query.nome;

        const resultado = nome
            ? usuarios.filter(usuario =>
                usuario.nome.toLowerCase().includes(nome.toLowerCase())
            )
            : usuarios;

        res.status(200).json(resultado);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de usuários.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Projeto 2 rodando na porta ${PORT}`);
});