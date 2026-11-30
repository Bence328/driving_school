'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('lessons', {
      distance: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      lesson_start: {
        type: Sequelize.DATE,
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT
      },

      studentId:
      {
        type: Sequelize.INTEGER,

        references:
        {
          model: "students",
          key: "ID",
        },

        allowNull: false,

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },

      instructorId:
      {
        type: Sequelize.INTEGER,

        references:
        {
          model: "instructors",
          key: "ID",
        },

        allowNull: false,

        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      }
    })
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('lessons');
  }
};
