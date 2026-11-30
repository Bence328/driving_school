const {Model, DataTypes} = require("sequelize");

module.exports = (sequelize) => {
    class Car extends Model {};

    Car.init
    (
        {
            ID: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            plate_number:{
                type: DataTypes.STRING(50),
                allowNull: false,
            },
            model_name:{
                type: DataTypes.STRING(100),
                allowNull: false,
            },
            year:{
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            isManual:{
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: true
            },
            fuel_type:{
                type: DataTypes.ENUM("benzin", "dízel", "elektromos"),
                allowNull: false,
            }
            
        },
        {
            sequelize,
            modelName: "Car",
            tableName: "cars",
            freezeTableName: true,
            timestamps: false
        }
    )

    return Car;
}