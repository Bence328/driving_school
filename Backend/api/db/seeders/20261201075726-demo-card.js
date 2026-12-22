'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("cards", [
      { provider: "Visa", holder_name: "Péter Kovács", last_digits: "1234", expiry_date: "08/28", studentId: 1 },
      { provider: "Mastercard", holder_name: "Péter Kovács", last_digits: "4321", expiry_date: "11/29", studentId: 1 },

      { provider: "Mastercard", holder_name: "Anna Nagy", last_digits: "5678", expiry_date: "03/27", studentId: 2 },

      { provider: "Visa", holder_name: "Dávid Szabó", last_digits: "9012", expiry_date: "09/28", studentId: 3 },
      { provider: "Maestro", holder_name: "Dávid Szabó", last_digits: "2109", expiry_date: "01/27", studentId: 3 },

      { provider: "Visa", holder_name: "Eszter Tóth", last_digits: "1101", expiry_date: "05/29", studentId: 4 },
      { provider: "Mastercard", holder_name: "Eszter Tóth", last_digits: "1102", expiry_date: "12/30", studentId: 4 },

      { provider: "Mastercard", holder_name: "Bence Varga", last_digits: "2201", expiry_date: "07/28", studentId: 5 },

      { provider: "Visa", holder_name: "Lili Kiss", last_digits: "3301", expiry_date: "04/27", studentId: 6 },
      { provider: "Maestro", holder_name: "Lili Kiss", last_digits: "3302", expiry_date: "10/28", studentId: 6 },

      { provider: "Visa", holder_name: "Máté Molnár", last_digits: "4401", expiry_date: "02/29", studentId: 7 },
      { provider: "Mastercard", holder_name: "Máté Molnár", last_digits: "4402", expiry_date: "06/30", studentId: 7 },
      { provider: "Maestro", holder_name: "Máté Molnár", last_digits: "4403", expiry_date: "11/27", studentId: 7 },

      { provider: "Mastercard", holder_name: "Zsófi Németh", last_digits: "5501", expiry_date: "08/29", studentId: 8 },

      { provider: "Visa", holder_name: "Ádám Farkas", last_digits: "6601", expiry_date: "01/28", studentId: 9 },
      { provider: "Mastercard", holder_name: "Ádám Farkas", last_digits: "6602", expiry_date: "09/30", studentId: 9 },

      { provider: "Visa", holder_name: "Réka Balogh", last_digits: "7701", expiry_date: "03/29", studentId: 10 },
      { provider: "Maestro", holder_name: "Réka Balogh", last_digits: "7702", expiry_date: "12/27", studentId: 10 },

      { provider: "Mastercard", holder_name: "Gergő Papp", last_digits: "8801", expiry_date: "05/28", studentId: 11 },

      { provider: "Visa", holder_name: "Nóra Takács", last_digits: "9901", expiry_date: "07/29", studentId: 12 },
      { provider: "Mastercard", holder_name: "Nóra Takács", last_digits: "9902", expiry_date: "10/30", studentId: 12 },

      { provider: "Visa", holder_name: "Tamás Juhász", last_digits: "1011", expiry_date: "02/27", studentId: 13 },
      { provider: "Maestro", holder_name: "Tamás Juhász", last_digits: "1012", expiry_date: "06/28", studentId: 13 },

      { provider: "Mastercard", holder_name: "Fanni Lakatos", last_digits: "1211", expiry_date: "04/29", studentId: 14 },
      { provider: "Visa", holder_name: "Fanni Lakatos", last_digits: "1212", expiry_date: "08/30", studentId: 14 },
      { provider: "Maestro", holder_name: "Fanni Lakatos", last_digits: "1213", expiry_date: "11/28", studentId: 14 },

      { provider: "Visa", holder_name: "Balázs Mészáros", last_digits: "1411", expiry_date: "01/30", studentId: 15 },

      { provider: "Mastercard", holder_name: "Kitti Oláh", last_digits: "1511", expiry_date: "05/27", studentId: 16 },
      { provider: "Visa", holder_name: "Kitti Oláh", last_digits: "1512", expiry_date: "09/29", studentId: 16 },

      { provider: "Visa", holder_name: "Marcell Simon", last_digits: "1611", expiry_date: "03/28", studentId: 17 },
      { provider: "Maestro", holder_name: "Marcell Simon", last_digits: "1612", expiry_date: "12/29", studentId: 17 },

      { provider: "Mastercard", holder_name: "Viktória Rácz", last_digits: "1711", expiry_date: "07/30", studentId: 18 },

      { provider: "Visa", holder_name: "Levente Fekete", last_digits: "1811", expiry_date: "02/28", studentId: 19 },
      { provider: "Mastercard", holder_name: "Levente Fekete", last_digits: "1812", expiry_date: "10/29", studentId: 19 },

      { provider: "Maestro", holder_name: "Bogárka Szilágyi", last_digits: "1911", expiry_date: "06/27", studentId: 20 },
      { provider: "Visa", holder_name: "Bogárka Szilágyi", last_digits: "1912", expiry_date: "11/30", studentId: 20 },

      { provider: "Visa", holder_name: "Zoltán Török", last_digits: "2011", expiry_date: "04/28", studentId: 21 },
      { provider: "Mastercard", holder_name: "Zoltán Török", last_digits: "2012", expiry_date: "08/29", studentId: 21 },
      { provider: "Maestro", holder_name: "Zoltán Török", last_digits: "2013", expiry_date: "01/31", studentId: 21 },

      { provider: "Mastercard", holder_name: "Dorina Fehér", last_digits: "2111", expiry_date: "09/27", studentId: 22 },

      { provider: "Visa", holder_name: "Kristóf Balla", last_digits: "2211", expiry_date: "05/30", studentId: 23 },
      { provider: "Maestro", holder_name: "Kristóf Balla", last_digits: "2212", expiry_date: "12/28", studentId: 23 },

      { provider: "Mastercard", holder_name: "Jázmin Gál", last_digits: "2311", expiry_date: "03/30", studentId: 24 },
      { provider: "Visa", holder_name: "Jázmin Gál", last_digits: "2312", expiry_date: "07/28", studentId: 24 },

      { provider: "Visa", holder_name: "Patrik Király", last_digits: "2411", expiry_date: "10/27", studentId: 25 },

      { provider: "Mastercard", holder_name: "Hanna Sipos", last_digits: "2511", expiry_date: "02/30", studentId: 26 },
      { provider: "Visa", holder_name: "Hanna Sipos", last_digits: "2512", expiry_date: "06/29", studentId: 26 },

      { provider: "Visa", holder_name: "Roland Kocsis", last_digits: "2611", expiry_date: "08/27", studentId: 27 },

      { provider: "Mastercard", holder_name: "Luca Horváth", last_digits: "2711", expiry_date: "04/30", studentId: 28 },
      { provider: "Maestro", holder_name: "Luca Horváth", last_digits: "2712", expiry_date: "11/29", studentId: 28 }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("cards", null);
  }
};