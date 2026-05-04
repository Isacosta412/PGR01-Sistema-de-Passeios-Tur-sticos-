import banco from "../Banco.js";
import { DataTypes } from "sequelize";

const Reserva = banco.define("reserva", {
    idreserva: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_cliente: {
        type: DataTypes.STRING,
        allowNull: false
    },
    quantidade_pessoas: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    data_passeio: {
        type: DataTypes.DATE,
        allowNull: false
    },
    valor_total: {
        type: DataTypes.FLOAT
    },
    idtipopasseio: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

export default Reserva;
