'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("cars", [
      {
        plate_number: "ABC-123",
        model_name: "Toyota Corolla",
        year: 2021,
        isManual: true,
        fuel_type: "benzin",
        instructorId: 1
      },
      {
        plate_number: "AAA-101",
        model_name: "Toyota Yaris Hybrid",
        year: 2024,
        isManual: false,
        fuel_type: "elektromos",
        instructorId: 1
      },
      {
        plate_number: "DEF-456",
        model_name: "Volkswagen Golf",
        year: 2022,
        isManual: true,
        fuel_type: "dízel",
        instructorId: 2
      },
      {
        plate_number: "BBB-202",
        model_name: "Volkswagen ID.3",
        year: 2023,
        isManual: false,
        fuel_type: "elektromos",
        instructorId: 2
      },
      {
        plate_number: "GHI-789",
        model_name: "Škoda Octavia",
        year: 2020,
        isManual: true,
        fuel_type: "dízel",
        instructorId: 3
      },
      {
        plate_number: "JKL-321",
        model_name: "Hyundai i30",
        year: 2022,
        isManual: true,
        fuel_type: "benzin",
        instructorId: 4
      },
      {
        plate_number: "MNO-654",
        model_name: "Kia Ceed",
        year: 2021,
        isManual: true,
        fuel_type: "benzin",
        instructorId: 5
      },
      {
        plate_number: "PQR-987",
        model_name: "Suzuki Vitara",
        year: 2023,
        isManual: true,
        fuel_type: "benzin",
        instructorId: 6
      },
      {
        plate_number: "STU-147",
        model_name: "Renault Clio",
        year: 2019,
        isManual: true,
        fuel_type: "benzin",
        instructorId: 7
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("cars", null);
  }
};