class LessonService{

    constructor(repository){
        /**
         * @type { import("../repositories/LessonRepository") }
         */
        this.repository = repository;
    }

    async studentsLessons({where = {}} = {}){
        return await this.repository.studentsLessons({ where })
    }

    async instructorsLessons({ where = {}} = {}){
        return await this.repository.instructorsLessons({ where })
    }

    async studentsByInstructor({ where = {}} = {}){
        return await this.repository.studentsByInstructor({ where })
    }

    async avgDifferenceBetweenLessons({ where = {}} = {}){
        return await this.repository.avgDifferenceBetweenLessons({ where })
    }

    async cities({ where = {}} = {}){
        return await this.repository.cities({ where })
    }
}

module.exports = LessonService;