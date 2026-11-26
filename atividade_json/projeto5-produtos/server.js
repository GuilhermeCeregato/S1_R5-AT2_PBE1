
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3005;

app.get('/produtos/:pagina', (req, res) => {
    try {
        const arquivo = fs.readFileSync(
            path.join(__dirname, 'produtos.json'),
            'utf8'
        );

        const produtos = JSON.parse(arquivo);
        const pagina = Number(req.params.pagina);

        // Verifica se a página é válida.
        if (!Number.isInteger(pagina) || pagina < 1 || pagina > 3) {
            return res.status(404).json({
                mensagem: 'Página não encontrada'
            });
        }

        // Calcula quais produtos serão exibidos.
        const inicio = (pagina - 1) * 10;
        const fim = inicio + 10;

        const resultado = produtos.slice(inicio, fim);

        res.status(200).json(resultado);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao ler o arquivo de produtos.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Projeto 5 rodando na porta ${PORT}`);
});
