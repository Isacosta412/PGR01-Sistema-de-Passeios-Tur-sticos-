import banco from "../Banco.js";
import { DataTypes } from "sequelize";

const TipoPasseio = banco.define("tipopasseio", {
    idtipopasseio: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duracao: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valor_por_pessoa: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
});

export default TipoPasseio;
