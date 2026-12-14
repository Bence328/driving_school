'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("instructors", [
      {
        first_name: "Gábor",
        last_name: "Horváth",
        email: "gabor.horvath@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110001",
        driving_school: "Start Autósiskola"
      },
      {
        first_name: "Zsuzsanna",
        last_name: "Kovács",
        email: "zsuzsanna.kovacs@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110002",
        driving_school: "Start Autósiskola"
      },
      {
        first_name: "Imre",
        last_name: "Szabó",
        email: "imre.szabo@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110003",
        driving_school: "Profi Autósiskola"
      },
      {
        first_name: "Katalin",
        last_name: "Tóth",
        email: "katalin.toth@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110004",
        driving_school: "Profi Autósiskola"
      },
      {
        first_name: "László",
        last_name: "Németh",
        email: "laszlo.nemeth@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110005",
        driving_school: "Expressz Autósiskola"
      },
      {
        first_name: "Mónika",
        last_name: "Varga",
        email: "monika.varga@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110006",
        driving_school: "Expressz Autósiskola"
      },
      {
        first_name: "Róbert",
        last_name: "Farkas",
        email: "robert.farkas@autosiskola.hu",
        password: "password123",
        phone_number: "+36204110007",
        driving_school: "Kék Fény Autósiskola"
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("instructors", null);
  }
};
