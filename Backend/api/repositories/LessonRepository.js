const { fn, col, literal } = require("sequelize");

class LessonRepository {
    constructor(model) {
        this.model = model;
    }

    async studentsLessons({ where = {} } = {}) {
        try {
            return await this.model.findAll(
                {
                    where,
                })
        } catch (error) {
            console.log(error);
        }
    }

    // Kell-e a két fgv? Vagy elég egy? (studentid v instructorid a where-be)
    async instructorsLessons({ where = {} } = {}) {
        try {
            return await this.model.findAll(
                {
                    where,
                })
        } catch (error) {
            console.log(error);
        }
    }

    async studentsByInstructor({ where = {}, order = [] } = {}) {
        try {
            return await this.model.findAll({
                attributes: [
                    [fn("concat", col("students.last_name"), " ", col("students.first_name")), "student_name"],
                    "students.ID"
                ],
                where,

                include: [
                    { association: "students" }
                ],

                group: ["students.ID"],

                order
            })
        } catch (error) {
            console.log(error);
        }
    }

    async avgDifferenceBetweenLessons({ where = {} } = {}) {
        try {
            return await this.model.findAll(
                {
                    attributes:
                        [
                            [col("lessonsDone.student_name"), "student_name"],
                            "student_id",
                            [
                                fn(
                                    "round",
                                    literal(
                                        "DATEDIFF(MAX(lesson_start), MIN(lesson_start)) / `lessonsDone`.`lessons_count`"
                                    )
                                ),
                                "days_count",
                            ],
                        ],

                    where,

                    include:
                        [
                            {
                                association: "lessonsDone",
                                attributes: [],
                            },
                        ],

                    group:
                        [
                            "student_id",
                        ],
                });
        }
        catch (error) {
            console.log(error);
        }
    }

    async cities({ where = {} } = {}) {
        try {
            return await this.model.findAll(
                {
                    attributes:
                        [
                            [col("students.city"), "city"],
                            [
                                fn("count", literal("DISTINCT `Lesson`.`student_id`")),
                                "amount_of_students",
                            ],
                        ],
                    where,

                    include:
                        [
                            {
                                association: "students",
                                attributes: [],
                            },
                        ],

                    group:
                        [
                            col("students.city"),
                        ],
                });
        }
        catch (error) {
            console.log(error);
        }
    }
}

module.exports = LessonRepository;