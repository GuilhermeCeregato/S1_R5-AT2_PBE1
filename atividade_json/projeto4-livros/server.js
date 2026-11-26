const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3004;

app.get('/livros', (req, res) => {
    try {
        const arquivo = fs.readFileSync(
            path.join(__dirname, 'livros.json'),
            'utf8'
        );

        let livros = JSON.parse(arquivo);

        const { titulo, autor, ano } = req.query;

        if (titulo) {
            livros = livros.filter(livro =>
                livro.titulo.toLowerCase().includes(titulo.toLowerCase())
            );
        }

        if (autor) {
            livros = livros.filter(livro =>
                livro.autor.toLowerCase().includes(autor.toLowerCase())
            );
        }

        if (ano) {
            livros = livros.filter(livro =>
                livro.ano >= Number(ano)
            );
        }

        res.status(200).json(livros);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de livros.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Projeto 4 rodando na porta ${PORT}`);
});