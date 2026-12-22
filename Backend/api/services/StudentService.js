class StudentService
{
    constructor(repository){
        /**
         * @type { import("../repositories/StudentRepository") }
         */
        this.repository = repository;
    }

    async lessonsDone({where = {}} = {}){
        return await this.repository.lessonsDone({ where })
    }

    async studentsPayedSum({where = {}} = {}){
        return await this.repository.studentsPayedSum({ where })
    }
}

module.exports = StudentService;