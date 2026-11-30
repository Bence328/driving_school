module.exports = (sequelize) =>
{
    const Students = require("./Student")(sequelize);
    const Instructors = require("./Instructor")(sequelize);
    const Cars = require("./Car")(sequelize);
    const Cards = require("./Card")(sequelize);
    const Lessons = require("./Lesson")(sequelize);
    const Payments = require("./Payment")(sequelize);

    Students.hasMany(Cards,{
        foreignKey: "studentId",

        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })

    Cards.belongsTo(Students, {
        foreignKey: "studentId",
    })


    Students.hasMany(Payments, {
        foreignKey: "studentId",

        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })

    Payments.belongsTo(Students,{
        foreignKey: "studentId",
    })


    Students.hasMany(Lessons, {
        foreignKey: "studentId",

        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })

    Lessons.belongsTo(Students,{
        foreignKey: "studentId",
    })


    Instructors.hasMany(Lessons, {
        foreignKey: "instructorId",

        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })

    Lessons.belongsTo(Instructors, {
        foreignKey: "instructorId"
    })


    Instructors.hasMany(Cars, {
        foreignKey: "instructorId",

        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    })

    Cars.belongsTo(Instructors, {
        foreignKey: "instructorId"
    })

    return { Students, Instructors, Cards, Payments, Lessons, Cars };
}