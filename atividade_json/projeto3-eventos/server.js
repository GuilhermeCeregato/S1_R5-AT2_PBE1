const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3003;

app.get('/eventos', (req, res) => {
    try {
        const arquivo = fs.readFileSync(
            path.join(__dirname, 'eventos.json'),
            'utf8'
        );

        const eventos = JSON.parse(arquivo);
        const data = req.query.data;

        const resultado = data
            ? eventos.filter(evento => evento.data === data)
            : eventos;

        res.status(200).json(resultado);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de eventos.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Projeto 3 rodando na porta ${PORT}`);
});