'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('payments', {
      ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      amount: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      type: {
        type: Sequelize.ENUM("készpénz", "kártya"),
        allowNull: false
      },
      date: {
        type: Sequelize.DATE,
        allowNull: false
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
      }
    })
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('payments')
  }
};
