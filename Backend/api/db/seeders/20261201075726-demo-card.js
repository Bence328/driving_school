'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("cards", [
      { provider: "Visa", holder_name: "Péter Kovács", last_digits: "1234", studentId: 1 },
      { provider: "Mastercard", holder_name: "Péter Kovács", last_digits: "4321", studentId: 1 },

      { provider: "Mastercard", holder_name: "Anna Nagy", last_digits: "5678", studentId: 2 },

      { provider: "Visa", holder_name: "Dávid Szabó", last_digits: "9012", studentId: 3 },
      { provider: "Maestro", holder_name: "Dávid Szabó", last_digits: "2109", studentId: 3 },

      { provider: "Visa", holder_name: "Eszter Tóth", last_digits: "1101", studentId: 4 },
      { provider: "Mastercard", holder_name: "Eszter Tóth", last_digits: "1102", studentId: 4 },

      { provider: "Mastercard", holder_name: "Bence Varga", last_digits: "2201", studentId: 5 },

      { provider: "Visa", holder_name: "Lili Kiss", last_digits: "3301", studentId: 6 },
      { provider: "Maestro", holder_name: "Lili Kiss", last_digits: "3302", studentId: 6 },

      { provider: "Visa", holder_name: "Máté Molnár", last_digits: "4401", studentId: 7 },
      { provider: "Mastercard", holder_name: "Máté Molnár", last_digits: "4402", studentId: 7 },
      { provider: "Maestro", holder_name: "Máté Molnár", last_digits: "4403", studentId: 7 },

      { provider: "Mastercard", holder_name: "Zsófi Németh", last_digits: "5501", studentId: 8 },

      { provider: "Visa", holder_name: "Ádám Farkas", last_digits: "6601", studentId: 9 },
      { provider: "Mastercard", holder_name: "Ádám Farkas", last_digits: "6602", studentId: 9 },

      { provider: "Visa", holder_name: "Réka Balogh", last_digits: "7701", studentId: 10 },
      { provider: "Maestro", holder_name: "Réka Balogh", last_digits: "7702", studentId: 10 },

      { provider: "Mastercard", holder_name: "Gergő Papp", last_digits: "8801", studentId: 11 },

      { provider: "Visa", holder_name: "Nóra Takács", last_digits: "9901", studentId: 12 },
      { provider: "Mastercard", holder_name: "Nóra Takács", last_digits: "9902", studentId: 12 },

      { provider: "Visa", holder_name: "Tamás Juhász", last_digits: "1011", studentId: 13 },
      { provider: "Maestro", holder_name: "Tamás Juhász", last_digits: "1012", studentId: 13 },

      { provider: "Mastercard", holder_name: "Fanni Lakatos", last_digits: "1211", studentId: 14 },
      { provider: "Visa", holder_name: "Fanni Lakatos", last_digits: "1212", studentId: 14 },
      { provider: "Maestro", holder_name: "Fanni Lakatos", last_digits: "1213", studentId: 14 },

      { provider: "Visa", holder_name: "Balázs Mészáros", last_digits: "1411", studentId: 15 },

      { provider: "Mastercard", holder_name: "Kitti Oláh", last_digits: "1511", studentId: 16 },
      { provider: "Visa", holder_name: "Kitti Oláh", last_digits: "1512", studentId: 16 },

      { provider: "Visa", holder_name: "Marcell Simon", last_digits: "1611", studentId: 17 },
      { provider: "Maestro", holder_name: "Marcell Simon", last_digits: "1612", studentId: 17 },

      { provider: "Mastercard", holder_name: "Viktória Rácz", last_digits: "1711", studentId: 18 },

      { provider: "Visa", holder_name: "Levente Fekete", last_digits: "1811", studentId: 19 },
      { provider: "Mastercard", holder_name: "Levente Fekete", last_digits: "1812", studentId: 19 },

      { provider: "Maestro", holder_name: "Bogárka Szilágyi", last_digits: "1911", studentId: 20 },
      { provider: "Visa", holder_name: "Bogárka Szilágyi", last_digits: "1912", studentId: 20 },

      { provider: "Visa", holder_name: "Zoltán Török", last_digits: "2011", studentId: 21 },
      { provider: "Mastercard", holder_name: "Zoltán Török", last_digits: "2012", studentId: 21 },
      { provider: "Maestro", holder_name: "Zoltán Török", last_digits: "2013", studentId: 21 },

      { provider: "Mastercard", holder_name: "Dorina Fehér", last_digits: "2111", studentId: 22 },

      { provider: "Visa", holder_name: "Kristóf Balla", last_digits: "2211", studentId: 23 },
      { provider: "Maestro", holder_name: "Kristóf Balla", last_digits: "2212", studentId: 23 },

      { provider: "Mastercard", holder_name: "Jázmin Gál", last_digits: "2311", studentId: 24 },
      { provider: "Visa", holder_name: "Jázmin Gál", last_digits: "2312", studentId: 24 },

      { provider: "Visa", holder_name: "Patrik Király", last_digits: "2411", studentId: 25 },

      { provider: "Mastercard", holder_name: "Hanna Sipos", last_digits: "2511", studentId: 26 },
      { provider: "Visa", holder_name: "Hanna Sipos", last_digits: "2512", studentId: 26 },

      { provider: "Visa", holder_name: "Roland Kocsis", last_digits: "2611", studentId: 27 },

      { provider: "Mastercard", holder_name: "Luca Horváth", last_digits: "2711", studentId: 28 },
      { provider: "Maestro", holder_name: "Luca Horváth", last_digits: "2712", studentId: 28 }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("cards", null);
  }
};