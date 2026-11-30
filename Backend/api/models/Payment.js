const {Model, DataTypes} = require("sequelize");

module.exports = (sequelize) => {
    class Payment extends Model {};

    Payment.init
    (
        {
            ID: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            amount:{
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            type:{
                type: DataTypes.ENUM("készpénz", "kártya"),
                allowNull: false
            },
            date: {
                type: DataTypes.DATE,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: "Payment",
            tableName: "payments",
            freezeTableName: true,
            timestamps: false
        }
    )

    return Payment;
}