'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('cars', {
      ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      plate_number: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      model_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      year: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      isManual: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      fuel_type: {
        type: Sequelize.ENUM("benzin", "dízel", "elektromos"),
        allowNull: false,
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
    await queryInterface.dropTable('cars');
  }
};
