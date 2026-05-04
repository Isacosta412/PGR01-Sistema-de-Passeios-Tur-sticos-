import TipoPasseio from "../models/TipoPasseio.js";

async function listar(req, res) {
    try {
        const dados = await TipoPasseio.findAll();
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function selecionar(req, res) {
    try {
        const id = req.params.id;
        const dados = await TipoPasseio.findByPk(id);
        if (!dados) return res.status(404).json({ erro: "Tipo de passeio não encontrado" });
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function excluir(req, res) {
    try {
        const id = req.params.id;
        const dados = await TipoPasseio.destroy({ where: { idtipopasseio: id } });
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function inserir(req, res) {
    try {
        const { nome, duracao, valor_por_pessoa } = req.body;
        const dados = await TipoPasseio.create({ nome, duracao, valor_por_pessoa });
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function alterar(req, res) {
    try {
        const id = req.params.id;
        const { nome, duracao, valor_por_pessoa } = req.body;
        const dados = await TipoPasseio.update(
            { nome, duracao, valor_por_pessoa },
            { where: { idtipopasseio: id } }
        );
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

export default { listar, selecionar, excluir, inserir, alterar };