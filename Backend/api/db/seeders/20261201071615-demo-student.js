'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("students", [
      {
        first_name: "Péter",
        last_name: "Kovács",
        email: "peter.kovacs1@student.hu",
        password: "password123",
        birthdate: new Date("2002-05-15"),
        phone_number: "+36301000101",
        city: "Budapest",
        address: "Kossuth utca 10."
      },
      {
        first_name: "Anna",
        last_name: "Nagy",
        email: "anna.nagy2@student.hu",
        password: "password456",
        birthdate: new Date("2001-08-22"),
        phone_number: "+36301000102",
        city: "Debrecen",
        address: "Petőfi utca 25."
      },
      {
        first_name: "Dávid",
        last_name: "Szabó",
        email: "david.szabo3@student.hu",
        password: "password789",
        birthdate: new Date("2003-11-10"),
        phone_number: "+36301000103",
        city: "Szeged",
        address: "Arany János utca 5."
      },
      {
        first_name: "Eszter",
        last_name: "Tóth",
        email: "eszter.toth4@student.hu",
        password: "password123",
        birthdate: new Date("2000-02-14"),
        phone_number: "+36301000104",
        city: "Miskolc",
        address: "Rákóczi út 18."
      },
      {
        first_name: "Bence",
        last_name: "Varga",
        email: "bence.varga5@student.hu",
        password: "password123",
        birthdate: new Date("2004-06-30"),
        phone_number: "+36301000105",
        city: "Pécs",
        address: "Bartók Béla út 42."
      },
      {
        first_name: "Lili",
        last_name: "Kiss",
        email: "lili.kiss6@student.hu",
        password: "password123",
        birthdate: new Date("2002-09-03"),
        phone_number: "+36301000106",
        city: "Győr",
        address: "Ady Endre utca 7."
      },
      {
        first_name: "Máté",
        last_name: "Molnár",
        email: "mate.molnar7@student.hu",
        password: "password123",
        birthdate: new Date("1999-12-19"),
        phone_number: "+36301000107",
        city: "Nyíregyháza",
        address: "Jókai Mór utca 31."
      },
      {
        first_name: "Zsófi",
        last_name: "Németh",
        email: "zsofi.nemeth8@student.hu",
        password: "password123",
        birthdate: new Date("2005-01-27"),
        phone_number: "+36301000108",
        city: "Kecskemét",
        address: "Dózsa György út 12."
      },
      {
        first_name: "Ádám",
        last_name: "Farkas",
        email: "adam.farkas9@student.hu",
        password: "password123",
        birthdate: new Date("2001-04-08"),
        phone_number: "+36301000109",
        city: "Székesfehérvár",
        address: "Hunyadi János utca 54."
      },
      {
        first_name: "Réka",
        last_name: "Balogh",
        email: "reka.balogh10@student.hu",
        password: "password123",
        birthdate: new Date("2003-07-16"),
        phone_number: "+36301000110",
        city: "Cegléd",
        address: "Széchenyi tér 3."
      },
      {
        first_name: "Gergő",
        last_name: "Papp",
        email: "gergo.papp11@student.hu",
        password: "password123",
        birthdate: new Date("2000-10-21"),
        phone_number: "+36301000111",
        city: "Budapest",
        address: "Andrássy út 66."
      },
      {
        first_name: "Nóra",
        last_name: "Takács",
        email: "nora.takacs12@student.hu",
        password: "password123",
        birthdate: new Date("2004-03-11"),
        phone_number: "+36301000112",
        city: "Debrecen",
        address: "Piac utca 29."
      },
      {
        first_name: "Tamás",
        last_name: "Juhász",
        email: "tamas.juhasz13@student.hu",
        password: "password123",
        birthdate: new Date("1998-06-05"),
        phone_number: "+36301000113",
        city: "Szeged",
        address: "Kárász utca 14."
      },
      {
        first_name: "Fanni",
        last_name: "Lakatos",
        email: "fanni.lakatos14@student.hu",
        password: "password123",
        birthdate: new Date("2002-12-01"),
        phone_number: "+36301000114",
        city: "Miskolc",
        address: "Széchenyi István utca 88."
      },
      {
        first_name: "Balázs",
        last_name: "Mészáros",
        email: "balazs.meszaros15@student.hu",
        password: "password123",
        birthdate: new Date("2003-01-19"),
        phone_number: "+36301000115",
        city: "Pécs",
        address: "Király utca 22."
      },
      {
        first_name: "Kitti",
        last_name: "Oláh",
        email: "kitti.olah16@student.hu",
        password: "password123",
        birthdate: new Date("2001-09-28"),
        phone_number: "+36301000116",
        city: "Győr",
        address: "Baross Gábor út 47."
      },
      {
        first_name: "Marcell",
        last_name: "Simon",
        email: "marcell.simon17@student.hu",
        password: "password123",
        birthdate: new Date("2004-11-04"),
        phone_number: "+36301000117",
        city: "Nyíregyháza",
        address: "Sóstói út 91."
      },
      {
        first_name: "Viktória",
        last_name: "Rácz",
        email: "viktoria.racz18@student.hu",
        password: "password123",
        birthdate: new Date("2000-07-12"),
        phone_number: "+36301000118",
        city: "Kecskemét",
        address: "Rákóczi út 63."
      },
      {
        first_name: "Levente",
        last_name: "Fekete",
        email: "levente.fekete19@student.hu",
        password: "password123",
        birthdate: new Date("2002-02-25"),
        phone_number: "+36301000119",
        city: "Székesfehérvár",
        address: "Fő utca 15."
      },
      {
        first_name: "Bogárka",
        last_name: "Szilágyi",
        email: "bogarka.szilagyi20@student.hu",
        password: "password123",
        birthdate: new Date("2005-05-09"),
        phone_number: "+36301000120",
        city: "Cegléd",
        address: "Kossuth Ferenc utca 38."
      },
      {
        first_name: "Zoltán",
        last_name: "Török",
        email: "zoltan.torok21@student.hu",
        password: "password123",
        birthdate: new Date("1999-08-17"),
        phone_number: "+36301000121",
        city: "Budapest",
        address: "Üllői út 104."
      },
      {
        first_name: "Dorina",
        last_name: "Fehér",
        email: "dorina.feher22@student.hu",
        password: "password123",
        birthdate: new Date("2003-04-23"),
        phone_number: "+36301000122",
        city: "Debrecen",
        address: "Bethlen utca 19."
      },
      {
        first_name: "Kristóf",
        last_name: "Balla",
        email: "kristof.balla23@student.hu",
        password: "password123",
        birthdate: new Date("2001-10-30"),
        phone_number: "+36301000123",
        city: "Szeged",
        address: "Tisza Lajos körút 52."
      },
      {
        first_name: "Jázmin",
        last_name: "Gál",
        email: "jazmin.gal24@student.hu",
        password: "password123",
        birthdate: new Date("2004-01-14"),
        phone_number: "+36301000124",
        city: "Miskolc",
        address: "Tizeshonvéd utca 27."
      },
      {
        first_name: "Patrik",
        last_name: "Király",
        email: "patrik.kiraly25@student.hu",
        password: "password123",
        birthdate: new Date("2002-06-07"),
        phone_number: "+36301000125",
        city: "Pécs",
        address: "Rákóczi út 71."
      },
      {
        first_name: "Hanna",
        last_name: "Sipos",
        email: "hanna.sipos26@student.hu",
        password: "password123",
        birthdate: new Date("2000-03-29"),
        phone_number: "+36301000126",
        city: "Győr",
        address: "Árpád út 11."
      },
      {
        first_name: "Roland",
        last_name: "Kocsis",
        email: "roland.kocsis27@student.hu",
        password: "password123",
        birthdate: new Date("2003-09-18"),
        phone_number: "+36301000127",
        city: "Nyíregyháza",
        address: "Bujtos utca 34."
      },
      {
        first_name: "Luca",
        last_name: "Horváth",
        email: "luca.horvath28@student.hu",
        password: "password123",
        birthdate: new Date("2005-07-02"),
        phone_number: "+36301000128",
        city: "Kecskemét",
        address: "Hoffmann János utca 9."
      },
      {
        first_name: "Dominik",
        last_name: "Vörös",
        email: "dominik.voros29@student.hu",
        password: "password123",
        birthdate: new Date("2001-12-11"),
        phone_number: "+36301000129",
        city: "Székesfehérvár",
        address: "Budai út 83."
      },
      {
        first_name: "Sára",
        last_name: "Hegedűs",
        email: "sara.hegedus30@student.hu",
        password: "password123",
        birthdate: new Date("2002-11-26"),
        phone_number: "+36301000130",
        city: "Cegléd",
        address: "Rákóczi út 46."
      },
      {
        first_name: "Bálint",
        last_name: "Pintér",
        email: "balint.pinter31@student.hu",
        password: "password123",
        birthdate: new Date("1999-05-04"),
        phone_number: "+36301000131",
        city: "Budapest",
        address: "Váci út 120."
      },
      {
        first_name: "Laura",
        last_name: "Pásztor",
        email: "laura.pasztor32@student.hu",
        password: "password123",
        birthdate: new Date("2004-08-13"),
        phone_number: "+36301000132",
        city: "Debrecen",
        address: "Cegléd utca 16."
      },
      {
        first_name: "Csaba",
        last_name: "Bodnár",
        email: "csaba.bodnar33@student.hu",
        password: "password123",
        birthdate: new Date("2000-01-22"),
        phone_number: "+36301000133",
        city: "Szeged",
        address: "Boldogasszony sugárút 39."
      },
      {
        first_name: "Emília",
        last_name: "Szűcs",
        email: "emilia.szucs34@student.hu",
        password: "password123",
        birthdate: new Date("2003-03-08"),
        phone_number: "+36301000134",
        city: "Miskolc",
        address: "Csabai kapu 61."
      },
      {
        first_name: "Norbert",
        last_name: "Bíró",
        email: "norbert.biro35@student.hu",
        password: "password123",
        birthdate: new Date("2002-10-15"),
        phone_number: "+36301000135",
        city: "Pécs",
        address: "Siklósi út 24."
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("students", null);
  }
};