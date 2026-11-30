const {Model, DataTypes} = require("sequelize");

module.exports = (sequelize) => {
    class Student extends Model {
        get name(){
            return `${this.last_name} ${this.first_name}`
        }
    };

    Student.init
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
            birthdate:{
                type: DataTypes.DATE,
                allowNull: false
            },
            phone_number:{
                type: DataTypes.STRING,
                allowNull: false,
                unique: true
            },
            city:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            address:{
                type: DataTypes.STRING,
                allowNull: false,
            },
            
            
        },
        {
            sequelize,
            modelName: "Student",
            tableName: "students",
            freezeTableName: true,
            timestamps: false
        }
    )

    return Student;
}