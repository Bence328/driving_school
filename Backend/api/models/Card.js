const {Model, DataTypes} = require("sequelize");

module.exports = (sequelize) => {
    class Card extends Model {};

    Card.init
    (
        {
            provider: {
                type: DataTypes.STRING,
                allowNull: false,
                primaryKey: true
            },
            holder_name: {
                type: DataTypes.STRING,
                allowNull: false,
                primaryKey: true
            },
            last_digits: {
                type: DataTypes.STRING,
                allowNull: false,
                primaryKey: true
            },
            expiry_date: {
                type: DataTypes.STRING,
                allowNull: false,
                primaryKey: true
            },
        },
        {
            sequelize,
            modelName: "Card",
            tableName: "cards",
            freezeTableName: true,
            timestamps: false
        }
    )

    return Card;
}