import Reserva from "../models/Reserva.js";
import TipoPasseio from "../models/TipoPasseio.js";

async function listar(req, res) {
    try {
        const dados = await Reserva.findAll();
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function selecionar(req, res) {
    try {
        const id = req.params.id;
        const dados = await Reserva.findByPk(id);
        if (!dados) return res.status(404).json({ erro: "Reserva não encontrada" });
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function excluir(req, res) {
    try {
        const id = req.params.id;
        const dados = await Reserva.destroy({ where: { idreserva: id } });
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function inserir(req, res) {
    try {
        const { nome_cliente, quantidade_pessoas, data_passeio, idtipopasseio } = req.body;

        const tipo = await TipoPasseio.findByPk(idtipopasseio);
        if (!tipo) return res.status(404).json({ erro: "Tipo de passeio não encontrado" });

        const valor_total = quantidade_pessoas * tipo.valor_por_pessoa;

        const dados = await Reserva.create({ 
            nome_cliente, 
            quantidade_pessoas, 
            data_passeio, 
            idtipopasseio,
            valor_total 
        });
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

async function alterar(req, res) {
    try {
        const id = req.params.id;
        const { nome_cliente, quantidade_pessoas, data_passeio, idtipopasseio } = req.body;

        const reservaAtual = await Reserva.findByPk(id);
        if (!reservaAtual) return res.status(404).json({ erro: "Reserva não encontrada" });

        const tipoId = idtipopasseio || reservaAtual.idtipopasseio;
        const qtd = quantidade_pessoas || reservaAtual.quantidade_pessoas;

        const tipo = await TipoPasseio.findByPk(tipoId);
        if (!tipo) return res.status(404).json({ erro: "Tipo de passeio não encontrado" });

        const valor_total = qtd * tipo.valor_por_pessoa;

        const dados = await Reserva.update(
            { nome_cliente, quantidade_pessoas, data_passeio, idtipopasseio, valor_total },
            { where: { idreserva: id } }
        );
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ erro: erro.message });
    }
}

export default { listar, selecionar, excluir, inserir, alterar };