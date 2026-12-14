const {fn, col} = require("sequelize");

class StudentRepository{
    constructor(model){
        this.model = model;
    }

    async lessonsDone({ where = {}} = {}) 
    {
        try {
            return await this.model.findAll(
            {
                attributes: [
                    "ID",
                    [fn("concat", col("last_name"), " ", col("first_name")), "student_name"],
                    [fn("sum", col("lessons.distance")), "kilometers_done"],
                    [fn("count", col("lessons.ID")), "lessons_count"]
                ],
                
                where,

                include: 
                [ 
                    {
                        association: "lessons",
                        attributes: []
                    } 
                ],

                group: ["ID", "last_name", "first_name"],

                order: [
                    [fn("count", col("lessons.ID")), "DESC"],
                    [fn("sum", col("lessons.distance")), "DESC"]
                ]
            })
        } catch (error) {
            console.log(error);
        }    
    }

    async studentsPayedSum({where = {}} = {})
    {
        try {
            return await this.model.findAll(
            {
                attributes: [
                    [fn("concat", col("last_name"), " ", col("first_name")), "student_name"],
                    "ID",
                    [fn("sum", col("payments.amount")), "payed"]
                ],

                where,

                include:[
                {
                    association: "payments",
                    attributes: []
                }],

                group: [
                    fn("concat", col("last_name"), " ", col("first_name"))
                ],

                order:[
                    [fn("sum", col("payments.amount")), "DESC"],
                    [fn("concat", col("last_name"), " ", col("first_name")), "ASC"]
                ]
            })
        } catch (error) {
            console.log(error);
        }
    }
}

module.exports = StudentRepository;