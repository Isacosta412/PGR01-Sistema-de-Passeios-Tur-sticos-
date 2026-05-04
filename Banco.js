import { Sequelize } from "sequelize";

const banco = new Sequelize("banco_passeios_turisticos", "postgres", "54321", {
  host: "localhost",
  port: 5432,
  dialect: "postgres",
  define: {
    timestamps: false,
    freezeTableName: true,
  },
});

export default banco;
