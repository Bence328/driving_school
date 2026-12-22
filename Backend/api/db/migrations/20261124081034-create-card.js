'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cards', {
      provider: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true
      },
      holder_name: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true
      },
      last_digits: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true
      },
      expiry_date: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true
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
    await queryInterface.dropTable('cards');
  }
};
