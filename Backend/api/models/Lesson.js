const {Model, DataTypes} = require("sequelize");

module.exports = (sequelize) => {
    class Lesson extends Model {};

    Lesson.init
    (
        {
            distance: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            lesson_start: {
                type: DataTypes.DATE,
                allowNull: false
            },
            description:{
                type: DataTypes.TEXT
            }
            
            
        },
        {
            sequelize,
            modelName: "Lesson",
            tableName: "lessons",
            freezeTableName: true,
            timestamps: false
        }
    )

    return Lesson;
}