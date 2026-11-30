const {Model, DataTypes} = require("sequelize");

module.exports = (sequelize) => {
    class Insturctor extends Model {};

    Insturctor.init
    (
        {
            ID: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            first_name:{
                type: DataTypes.STRING(50),
                allowNull: false,
            },
            last_name:{
                type: DataTypes.STRING(50),
                allowNull: false,
            },
            email:{
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            password:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            phone_number:{
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            driving_school:{
                type: DataTypes.STRING,
                allowNull: false
            }
            
            
        },
        {
            sequelize,
            modelName: "Instructor",
            tableName: "instructors",
            freezeTableName: true,
            timestamps: false
        }
    )

    return Insturctor;
}