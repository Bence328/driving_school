'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("payments", [
      // 1..18. tanuló: van kártyájuk, fizetnek kártyával és készpénzzel is
      { amount: 25000, type: "kártya", date: new Date("2026-01-10"), studentId: 1 },
      { amount: 18000, type: "készpénz", date: new Date("2026-02-12"), studentId: 1 },
      { amount: 30000, type: "kártya", date: new Date("2026-03-18"), studentId: 1 },

      { amount: 22000, type: "készpénz", date: new Date("2026-01-14"), studentId: 2 },
      { amount: 28000, type: "kártya", date: new Date("2026-02-20"), studentId: 2 },
      { amount: 15000, type: "készpénz", date: new Date("2026-04-02"), studentId: 2 },

      { amount: 35000, type: "kártya", date: new Date("2026-01-22"), studentId: 3 },
      { amount: 20000, type: "készpénz", date: new Date("2026-03-08"), studentId: 3 },

      { amount: 16000, type: "készpénz", date: new Date("2026-02-05"), studentId: 4 },
      { amount: 32000, type: "kártya", date: new Date("2026-03-25"), studentId: 4 },
      { amount: 24000, type: "kártya", date: new Date("2026-05-11"), studentId: 4 },

      { amount: 27000, type: "kártya", date: new Date("2026-02-11"), studentId: 5 },
      { amount: 19000, type: "készpénz", date: new Date("2026-04-14"), studentId: 5 },

      { amount: 21000, type: "készpénz", date: new Date("2026-01-29"), studentId: 6 },
      { amount: 29000, type: "kártya", date: new Date("2026-03-19"), studentId: 6 },

      { amount: 40000, type: "kártya", date: new Date("2026-01-08"), studentId: 7 },
      { amount: 25000, type: "készpénz", date: new Date("2026-02-27"), studentId: 7 },
      { amount: 33000, type: "kártya", date: new Date("2026-04-19"), studentId: 7 },

      { amount: 18500, type: "készpénz", date: new Date("2026-02-16"), studentId: 8 },
      { amount: 26000, type: "kártya", date: new Date("2026-04-07"), studentId: 8 },

      { amount: 31000, type: "kártya", date: new Date("2026-01-19"), studentId: 9 },
      { amount: 17000, type: "készpénz", date: new Date("2026-03-12"), studentId: 9 },

      { amount: 23000, type: "készpénz", date: new Date("2026-02-09"), studentId: 10 },
      { amount: 34000, type: "kártya", date: new Date("2026-04-22"), studentId: 10 },

      { amount: 29500, type: "kártya", date: new Date("2026-01-25"), studentId: 11 },
      { amount: 22000, type: "készpénz", date: new Date("2026-03-30"), studentId: 11 },

      { amount: 15500, type: "készpénz", date: new Date("2026-02-18"), studentId: 12 },
      { amount: 27500, type: "kártya", date: new Date("2026-04-10"), studentId: 12 },

      { amount: 36000, type: "kártya", date: new Date("2026-02-01"), studentId: 13 },
      { amount: 19500, type: "készpénz", date: new Date("2026-03-21"), studentId: 13 },

      { amount: 24500, type: "készpénz", date: new Date("2026-02-13"), studentId: 14 },
      { amount: 31500, type: "kártya", date: new Date("2026-04-16"), studentId: 14 },

      { amount: 28500, type: "kártya", date: new Date("2026-03-03"), studentId: 15 },
      { amount: 16500, type: "készpénz", date: new Date("2026-04-25"), studentId: 15 },

      { amount: 20500, type: "készpénz", date: new Date("2026-02-22"), studentId: 16 },
      { amount: 30500, type: "kártya", date: new Date("2026-04-12"), studentId: 16 },

      { amount: 32500, type: "kártya", date: new Date("2026-03-06"), studentId: 17 },
      { amount: 18000, type: "készpénz", date: new Date("2026-05-01"), studentId: 17 },

      { amount: 21500, type: "készpénz", date: new Date("2026-02-26"), studentId: 18 },
      { amount: 26500, type: "kártya", date: new Date("2026-04-18"), studentId: 18 },

      // 19..24. tanuló: van mentett kártyájuk, de eddig csak készpénzzel fizettek
      { amount: 15000, type: "készpénz", date: new Date("2026-03-04"), studentId: 19 },
      { amount: 20000, type: "készpénz", date: new Date("2026-04-15"), studentId: 19 },

      { amount: 18000, type: "készpénz", date: new Date("2026-03-11"), studentId: 20 },
      { amount: 22000, type: "készpénz", date: new Date("2026-05-02"), studentId: 20 },

      { amount: 25000, type: "készpénz", date: new Date("2026-02-28"), studentId: 21 },
      { amount: 17500, type: "készpénz", date: new Date("2026-04-09"), studentId: 21 },

      { amount: 16000, type: "készpénz", date: new Date("2026-03-15"), studentId: 22 },
      { amount: 19000, type: "készpénz", date: new Date("2026-04-28"), studentId: 22 },

      { amount: 21000, type: "készpénz", date: new Date("2026-03-20"), studentId: 23 },
      { amount: 23000, type: "készpénz", date: new Date("2026-05-06"), studentId: 23 },

      { amount: 15500, type: "készpénz", date: new Date("2026-04-01"), studentId: 24 },
      { amount: 18500, type: "készpénz", date: new Date("2026-05-10"), studentId: 24 },

      // 25..28. tanulók: van kártyájuk, de még nincs befizetésük -> kihagyva

      // 29..32. tanuló: nincs kártyájuk, csak készpénzzel fizetnek
      { amount: 15000, type: "készpénz", date: new Date("2026-04-04"), studentId: 29 },
      { amount: 20000, type: "készpénz", date: new Date("2026-05-12"), studentId: 29 },

      { amount: 17000, type: "készpénz", date: new Date("2026-04-08"), studentId: 30 },
      { amount: 19500, type: "készpénz", date: new Date("2026-05-15"), studentId: 30 },

      { amount: 22000, type: "készpénz", date: new Date("2026-04-14"), studentId: 31 },
      { amount: 18000, type: "készpénz", date: new Date("2026-05-19"), studentId: 31 },

      { amount: 16500, type: "készpénz", date: new Date("2026-04-20"), studentId: 32 },
      { amount: 21500, type: "készpénz", date: new Date("2026-05-24"), studentId: 32 }

      // 33..35. tanulók: még egyáltalán nem fizettek -> kihagyva
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("payments", null);
  }
};