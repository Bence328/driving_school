'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("lessons", [
      // 1. tanuló (vizsgaközeli: 30 óra, oktató: 1)
      { distance: 15, lesson_start: new Date("2026-01-10T08:00:00"), description: "Első városi vezetés", studentId: 1, instructorId: 1 },
      { distance: 18, lesson_start: new Date("2026-01-12T09:00:00"), description: "Sávtartás és kanyarodás", studentId: 1, instructorId: 1 },
      { distance: 20, lesson_start: new Date("2026-01-15T10:00:00"), description: "Körforgalmak gyakorlása", studentId: 1, instructorId: 1 },
      { distance: 14, lesson_start: new Date("2026-01-18T11:00:00"), description: "Párhuzamos parkolás", studentId: 1, instructorId: 1 },
      { distance: 16, lesson_start: new Date("2026-01-20T08:00:00"), description: "Merőleges beállás", studentId: 1, instructorId: 1 },
      { distance: 22, lesson_start: new Date("2026-01-23T13:00:00"), description: "Többsávos csomópontok", studentId: 1, instructorId: 1 },
      { distance: 28, lesson_start: new Date("2026-01-26T09:00:00"), description: "Országúti haladás", studentId: 1, instructorId: 1 },
      { distance: 30, lesson_start: new Date("2026-01-29T10:00:00"), description: "Előzési helyzetek felmérése", studentId: 1, instructorId: 1 },
      { distance: 17, lesson_start: new Date("2026-02-02T14:00:00"), description: "Belvárosi csúcsforgalom", studentId: 1, instructorId: 1 },
      { distance: 19, lesson_start: new Date("2026-02-05T08:30:00"), description: "Visszapillantó és holttér ellenőrzés", studentId: 1, instructorId: 1 },
      { distance: 21, lesson_start: new Date("2026-02-08T11:00:00"), description: "Hegymenet és emelkedőn indulás", studentId: 1, instructorId: 1 },
      { distance: 16, lesson_start: new Date("2026-02-11T15:00:00"), description: "Szűk utcák és elsőbbségadás", studentId: 1, instructorId: 1 },
      { distance: 32, lesson_start: new Date("2026-02-14T09:00:00"), description: "Autópályás felhajtás és haladás", studentId: 1, instructorId: 1 },
      { distance: 24, lesson_start: new Date("2026-02-17T10:00:00"), description: "Villamossínes kereszteződések", studentId: 1, instructorId: 1 },
      { distance: 18, lesson_start: new Date("2026-02-20T12:00:00"), description: "Megfordulás szűk helyen", studentId: 1, instructorId: 1 },
      { distance: 25, lesson_start: new Date("2026-02-23T08:00:00"), description: "Hosszabb városi kör", studentId: 1, instructorId: 1 },
      { distance: 27, lesson_start: new Date("2026-02-26T13:00:00"), description: "Országúti tempótartás", studentId: 1, instructorId: 1 },
      { distance: 15, lesson_start: new Date("2026-03-01T10:30:00"), description: "Parkolóházi manőverek", studentId: 1, instructorId: 1 },
      { distance: 20, lesson_start: new Date("2026-03-04T14:00:00"), description: "Körforgalom többszöri sávváltással", studentId: 1, instructorId: 1 },
      { distance: 22, lesson_start: new Date("2026-03-07T09:00:00"), description: "Városi forgalmi helyzetek", studentId: 1, instructorId: 1 },
      { distance: 29, lesson_start: new Date("2026-03-10T11:00:00"), description: "Országúti vezetés és lehajtás", studentId: 1, instructorId: 1 },
      { distance: 19, lesson_start: new Date("2026-03-13T15:00:00"), description: "Hátramenetes parkolás gyakorlás", studentId: 1, instructorId: 1 },
      { distance: 23, lesson_start: new Date("2026-03-16T08:00:00"), description: "Önálló útvonalvezetés", studentId: 1, instructorId: 1 },
      { distance: 26, lesson_start: new Date("2026-03-19T10:00:00"), description: "Vizsgaútvonal 1. gyakorlás", studentId: 1, instructorId: 1 },
      { distance: 24, lesson_start: new Date("2026-03-22T12:00:00"), description: "Vizsgaútvonal 2. gyakorlás", studentId: 1, instructorId: 1 },
      { distance: 21, lesson_start: new Date("2026-03-25T14:00:00"), description: "Hibák javítása forgalomban", studentId: 1, instructorId: 1 },
      { distance: 25, lesson_start: new Date("2026-03-28T09:30:00"), description: "Önálló döntéshozatal forgalomban", studentId: 1, instructorId: 1 },
      { distance: 22, lesson_start: new Date("2026-03-31T11:00:00"), description: "Próbavizsga 1. rész", studentId: 1, instructorId: 1 },
      { distance: 24, lesson_start: new Date("2026-04-03T13:00:00"), description: "Próbavizsga 2. rész", studentId: 1, instructorId: 1 },
      { distance: 20, lesson_start: new Date("2026-04-06T08:00:00"), description: "Vizsga előtti utolsó finomhangolás", studentId: 1, instructorId: 1 },

      // 2. tanuló (vizsgaközeli: 32 óra, oktató: 2)
      { distance: 14, lesson_start: new Date("2026-01-11T09:00:00"), description: "Első városi vezetés", studentId: 2, instructorId: 2 },
      { distance: 17, lesson_start: new Date("2026-01-13T10:00:00"), description: "Alapvető manőverek és fékezés", studentId: 2, instructorId: 2 },
      { distance: 19, lesson_start: new Date("2026-01-16T11:00:00"), description: "Sávváltás városi forgalomban", studentId: 2, instructorId: 2 },
      { distance: 15, lesson_start: new Date("2026-01-19T14:00:00"), description: "Parkolási gyakorlat", studentId: 2, instructorId: 2 },
      { distance: 21, lesson_start: new Date("2026-01-22T08:30:00"), description: "Körforgalmak", studentId: 2, instructorId: 2 },
      { distance: 26, lesson_start: new Date("2026-01-25T10:00:00"), description: "Országúti vezetés", studentId: 2, instructorId: 2 },
      { distance: 18, lesson_start: new Date("2026-01-28T13:00:00"), description: "Kereszteződések átvizsgálása", studentId: 2, instructorId: 2 },
      { distance: 20, lesson_start: new Date("2026-01-31T15:00:00"), description: "Párhuzamos parkolás finomítása", studentId: 2, instructorId: 2 },
      { distance: 24, lesson_start: new Date("2026-02-03T09:00:00"), description: "Belvárosi forgalom", studentId: 2, instructorId: 2 },
      { distance: 29, lesson_start: new Date("2026-02-06T11:00:00"), description: "Országúti előzési gyakorlat", studentId: 2, instructorId: 2 },
      { distance: 16, lesson_start: new Date("2026-02-09T14:00:00"), description: "Szűk utcai haladás", studentId: 2, instructorId: 2 },
      { distance: 22, lesson_start: new Date("2026-02-12T08:00:00"), description: "Többsávos útvezetés", studentId: 2, instructorId: 2 },
      { distance: 31, lesson_start: new Date("2026-02-15T10:30:00"), description: "Autópályás vezetés", studentId: 2, instructorId: 2 },
      { distance: 19, lesson_start: new Date("2026-02-18T13:30:00"), description: "Merőleges parkolás", studentId: 2, instructorId: 2 },
      { distance: 23, lesson_start: new Date("2026-02-21T09:00:00"), description: "Városi csomópontok", studentId: 2, instructorId: 2 },
      { distance: 25, lesson_start: new Date("2026-02-24T11:00:00"), description: "Hosszabb útvonal tervezéssel", studentId: 2, instructorId: 2 },
      { distance: 17, lesson_start: new Date("2026-02-27T14:00:00"), description: "Megfordulás és tolatás", studentId: 2, instructorId: 2 },
      { distance: 27, lesson_start: new Date("2026-03-02T08:30:00"), description: "Országúti tempó és előzés", studentId: 2, instructorId: 2 },
      { distance: 21, lesson_start: new Date("2026-03-05T10:00:00"), description: "Városi vezetés", studentId: 2, instructorId: 2 },
      { distance: 20, lesson_start: new Date("2026-03-08T12:00:00"), description: "Parkolás forgalmas helyen", studentId: 2, instructorId: 2 },
      { distance: 24, lesson_start: new Date("2026-03-11T14:30:00"), description: "Körforgalom és sávválasztás", studentId: 2, instructorId: 2 },
      { distance: 28, lesson_start: new Date("2026-03-14T09:00:00"), description: "Országúti gyakorlás", studentId: 2, instructorId: 2 },
      { distance: 18, lesson_start: new Date("2026-03-17T11:00:00"), description: "Belvárosi manőverek", studentId: 2, instructorId: 2 },
      { distance: 22, lesson_start: new Date("2026-03-20T13:00:00"), description: "Önálló vezetés", studentId: 2, instructorId: 2 },
      { distance: 25, lesson_start: new Date("2026-03-23T15:00:00"), description: "Vizsgaútvonal gyakorlása", studentId: 2, instructorId: 2 },
      { distance: 23, lesson_start: new Date("2026-03-26T08:00:00"), description: "Vizsgaútvonal ismétlése", studentId: 2, instructorId: 2 },
      { distance: 19, lesson_start: new Date("2026-03-29T10:00:00"), description: "Parkolás és visszapillantó használat", studentId: 2, instructorId: 2 },
      { distance: 26, lesson_start: new Date("2026-04-01T12:00:00"), description: "Országúti és városi vegyes kör", studentId: 2, instructorId: 2 },
      { distance: 21, lesson_start: new Date("2026-04-04T14:00:00"), description: "Önálló útvonal", studentId: 2, instructorId: 2 },
      { distance: 24, lesson_start: new Date("2026-04-07T09:30:00"), description: "Próbavizsga", studentId: 2, instructorId: 2 },
      { distance: 20, lesson_start: new Date("2026-04-10T11:00:00"), description: "Hibajavítás próbavizsga után", studentId: 2, instructorId: 2 },
      { distance: 22, lesson_start: new Date("2026-04-13T13:00:00"), description: "Vizsgafelkészítő záróóra", studentId: 2, instructorId: 2 },

      // 3. tanuló (vizsgaközeli: 31 óra, oktató: 3)
      { distance: 15, lesson_start: new Date("2026-01-12T08:00:00"), description: "Első vezetés", studentId: 3, instructorId: 3 },
      { distance: 18, lesson_start: new Date("2026-01-14T10:00:00"), description: "Városi alapok", studentId: 3, instructorId: 3 },
      { distance: 20, lesson_start: new Date("2026-01-17T12:00:00"), description: "Körforgalom", studentId: 3, instructorId: 3 },
      { distance: 16, lesson_start: new Date("2026-01-20T14:00:00"), description: "Parkolás", studentId: 3, instructorId: 3 },
      { distance: 25, lesson_start: new Date("2026-01-23T09:00:00"), description: "Országút", studentId: 3, instructorId: 3 },
      { distance: 19, lesson_start: new Date("2026-01-26T11:00:00"), description: "Sávváltások", studentId: 3, instructorId: 3 },
      { distance: 22, lesson_start: new Date("2026-01-29T13:00:00"), description: "Városi kereszteződések", studentId: 3, instructorId: 3 },
      { distance: 17, lesson_start: new Date("2026-02-01T15:00:00"), description: "Párhuzamos beállás", studentId: 3, instructorId: 3 },
      { distance: 27, lesson_start: new Date("2026-02-04T08:30:00"), description: "Országúti haladás", studentId: 3, instructorId: 3 },
      { distance: 21, lesson_start: new Date("2026-02-07T10:30:00"), description: "Belvárosi forgalom", studentId: 3, instructorId: 3 },
      { distance: 30, lesson_start: new Date("2026-02-10T12:30:00"), description: "Autópályás vezetés", studentId: 3, instructorId: 3 },
      { distance: 18, lesson_start: new Date("2026-02-13T14:30:00"), description: "Szűk utcák", studentId: 3, instructorId: 3 },
      { distance: 23, lesson_start: new Date("2026-02-16T09:00:00"), description: "Körforgalmi sávok", studentId: 3, instructorId: 3 },
      { distance: 20, lesson_start: new Date("2026-02-19T11:00:00"), description: "Merőleges parkolás", studentId: 3, instructorId: 3 },
      { distance: 26, lesson_start: new Date("2026-02-22T13:00:00"), description: "Országúti előzés", studentId: 3, instructorId: 3 },
      { distance: 22, lesson_start: new Date("2026-02-25T15:00:00"), description: "Városi vezetés", studentId: 3, instructorId: 3 },
      { distance: 19, lesson_start: new Date("2026-02-28T08:00:00"), description: "Megfordulás", studentId: 3, instructorId: 3 },
      { distance: 24, lesson_start: new Date("2026-03-03T10:00:00"), description: "Többsávos út", studentId: 3, instructorId: 3 },
      { distance: 28, lesson_start: new Date("2026-03-06T12:00:00"), description: "Országúti kör", studentId: 3, instructorId: 3 },
      { distance: 17, lesson_start: new Date("2026-03-09T14:00:00"), description: "Parkolási gyakorlat", studentId: 3, instructorId: 3 },
      { distance: 21, lesson_start: new Date("2026-03-12T09:00:00"), description: "Belváros", studentId: 3, instructorId: 3 },
      { distance: 25, lesson_start: new Date("2026-03-15T11:00:00"), description: "Önálló vezetés", studentId: 3, instructorId: 3 },
      { distance: 23, lesson_start: new Date("2026-03-18T13:00:00"), description: "Vizsgaútvonal 1.", studentId: 3, instructorId: 3 },
      { distance: 20, lesson_start: new Date("2026-03-21T15:00:00"), description: "Körforgalom és parkolás", studentId: 3, instructorId: 3 },
      { distance: 27, lesson_start: new Date("2026-03-24T08:30:00"), description: "Vizsgaútvonal 2.", studentId: 3, instructorId: 3 },
      { distance: 22, lesson_start: new Date("2026-03-27T10:30:00"), description: "Forró pontok gyakorlása", studentId: 3, instructorId: 3 },
      { distance: 19, lesson_start: new Date("2026-03-30T12:30:00"), description: "Tolatás és beállás", studentId: 3, instructorId: 3 },
      { distance: 24, lesson_start: new Date("2026-04-02T14:30:00"), description: "Önálló útvonal", studentId: 3, instructorId: 3 },
      { distance: 26, lesson_start: new Date("2026-04-05T09:00:00"), description: "Próbavizsga", studentId: 3, instructorId: 3 },
      { distance: 21, lesson_start: new Date("2026-04-08T11:00:00"), description: "Vizsgafelkészítés", studentId: 3, instructorId: 3 },
      { distance: 23, lesson_start: new Date("2026-04-11T13:00:00"), description: "Utolsó gyakorlóóra", studentId: 3, instructorId: 3 },

      // 4. tanuló (vizsgaközeli: 30 óra, oktató: 4)
      { distance: 15, lesson_start: new Date("2026-01-13T08:00:00"), description: "Első városi óra", studentId: 4, instructorId: 4 },
      { distance: 18, lesson_start: new Date("2026-01-15T10:00:00"), description: "Sávtartás", studentId: 4, instructorId: 4 },
      { distance: 20, lesson_start: new Date("2026-01-18T12:00:00"), description: "Körforgalom", studentId: 4, instructorId: 4 },
      { distance: 16, lesson_start: new Date("2026-01-21T14:00:00"), description: "Parkolás", studentId: 4, instructorId: 4 },
      { distance: 25, lesson_start: new Date("2026-01-24T09:00:00"), description: "Országút", studentId: 4, instructorId: 4 },
      { distance: 19, lesson_start: new Date("2026-01-27T11:00:00"), description: "Városi csomópontok", studentId: 4, instructorId: 4 },
      { distance: 22, lesson_start: new Date("2026-01-30T13:00:00"), description: "Sávváltás", studentId: 4, instructorId: 4 },
      { distance: 17, lesson_start: new Date("2026-02-02T15:00:00"), description: "Párhuzamos parkolás", studentId: 4, instructorId: 4 },
      { distance: 28, lesson_start: new Date("2026-02-05T08:30:00"), description: "Országúti vezetés", studentId: 4, instructorId: 4 },
      { distance: 21, lesson_start: new Date("2026-02-08T10:30:00"), description: "Belvárosi forgalom", studentId: 4, instructorId: 4 },
      { distance: 30, lesson_start: new Date("2026-02-11T12:30:00"), description: "Autópálya", studentId: 4, instructorId: 4 },
      { distance: 18, lesson_start: new Date("2026-02-14T14:30:00"), description: "Szűk utcák", studentId: 4, instructorId: 4 },
      { distance: 23, lesson_start: new Date("2026-02-17T09:00:00"), description: "Körforgalom", studentId: 4, instructorId: 4 },
      { distance: 20, lesson_start: new Date("2026-02-20T11:00:00"), description: "Merőleges parkolás", studentId: 4, instructorId: 4 },
      { distance: 26, lesson_start: new Date("2026-02-23T13:00:00"), description: "Országúti haladás", studentId: 4, instructorId: 4 },
      { distance: 22, lesson_start: new Date("2026-02-26T15:00:00"), description: "Városi vezetés", studentId: 4, instructorId: 4 },
      { distance: 19, lesson_start: new Date("2026-03-01T08:00:00"), description: "Megfordulás", studentId: 4, instructorId: 4 },
      { distance: 24, lesson_start: new Date("2026-03-04T10:00:00"), description: "Többsávos út", studentId: 4, instructorId: 4 },
      { distance: 27, lesson_start: new Date("2026-03-07T12:00:00"), description: "Országúti kör", studentId: 4, instructorId: 4 },
      { distance: 17, lesson_start: new Date("2026-03-10T14:00:00"), description: "Parkolás", studentId: 4, instructorId: 4 },
      { distance: 21, lesson_start: new Date("2026-03-13T09:00:00"), description: "Belváros", studentId: 4, instructorId: 4 },
      { distance: 25, lesson_start: new Date("2026-03-16T11:00:00"), description: "Önálló vezetés", studentId: 4, instructorId: 4 },
      { distance: 23, lesson_start: new Date("2026-03-19T13:00:00"), description: "Vizsgaútvonal 1.", studentId: 4, instructorId: 4 },
      { distance: 20, lesson_start: new Date("2026-03-22T15:00:00"), description: "Körforgalom és parkolás", studentId: 4, instructorId: 4 },
      { distance: 26, lesson_start: new Date("2026-03-25T08:30:00"), description: "Vizsgaútvonal 2.", studentId: 4, instructorId: 4 },
      { distance: 22, lesson_start: new Date("2026-03-28T10:30:00"), description: "Forgalmi helyzetek", studentId: 4, instructorId: 4 },
      { distance: 19, lesson_start: new Date("2026-03-31T12:30:00"), description: "Tolatás és beállás", studentId: 4, instructorId: 4 },
      { distance: 24, lesson_start: new Date("2026-04-03T14:30:00"), description: "Önálló útvonal", studentId: 4, instructorId: 4 },
      { distance: 25, lesson_start: new Date("2026-04-06T09:00:00"), description: "Próbavizsga", studentId: 4, instructorId: 4 },
      { distance: 22, lesson_start: new Date("2026-04-09T11:00:00"), description: "Vizsga előtti gyakorlás", studentId: 4, instructorId: 4 },

      // 5..12. tanuló (középhaladó / haladó: több óra vegyes oktatókkal)
      { distance: 15, lesson_start: new Date("2026-02-01T09:00:00"), description: "Első városi óra", studentId: 5, instructorId: 5 },
      { distance: 18, lesson_start: new Date("2026-02-05T11:00:00"), description: "Körforgalom", studentId: 5, instructorId: 5 },
      { distance: 20, lesson_start: new Date("2026-02-10T13:00:00"), description: "Parkolási gyakorlat", studentId: 5, instructorId: 5 },
      { distance: 24, lesson_start: new Date("2026-02-15T15:00:00"), description: "Országúti vezetés", studentId: 5, instructorId: 5 },
      { distance: 19, lesson_start: new Date("2026-02-20T08:00:00"), description: "Sávváltás városban", studentId: 5, instructorId: 5 },
      { distance: 22, lesson_start: new Date("2026-02-25T10:00:00"), description: "Belvárosi forgalom", studentId: 5, instructorId: 5 },
      { distance: 17, lesson_start: new Date("2026-03-02T12:00:00"), description: "Párhuzamos parkolás", studentId: 5, instructorId: 5 },
      { distance: 26, lesson_start: new Date("2026-03-07T14:00:00"), description: "Országúti haladás", studentId: 5, instructorId: 5 },

      { distance: 16, lesson_start: new Date("2026-02-03T10:00:00"), description: "Első vezetés", studentId: 6, instructorId: 6 },
      { distance: 19, lesson_start: new Date("2026-02-08T12:00:00"), description: "Kereszteződések", studentId: 6, instructorId: 6 },
      { distance: 21, lesson_start: new Date("2026-02-13T14:00:00"), description: "Körforgalom", studentId: 6, instructorId: 6 },
      { distance: 15, lesson_start: new Date("2026-02-18T09:00:00"), description: "Parkolás", studentId: 6, instructorId: 6 },
      { distance: 25, lesson_start: new Date("2026-02-23T11:00:00"), description: "Országút", studentId: 6, instructorId: 6 },
      { distance: 20, lesson_start: new Date("2026-02-28T13:00:00"), description: "Városi vezetés", studentId: 6, instructorId: 6 },
      { distance: 22, lesson_start: new Date("2026-03-05T15:00:00"), description: "Sávválasztás", studentId: 6, instructorId: 6 },

      { distance: 18, lesson_start: new Date("2026-01-20T08:30:00"), description: "Első városi óra", studentId: 7, instructorId: 7 },
      { distance: 20, lesson_start: new Date("2026-01-25T10:30:00"), description: "Körforgalom", studentId: 7, instructorId: 7 },
      { distance: 24, lesson_start: new Date("2026-01-30T12:30:00"), description: "Országúti vezetés", studentId: 7, instructorId: 7 },
      { distance: 16, lesson_start: new Date("2026-02-04T14:30:00"), description: "Parkolási gyakorlat", studentId: 7, instructorId: 7 },
      { distance: 22, lesson_start: new Date("2026-02-09T09:00:00"), description: "Belvárosi forgalom", studentId: 7, instructorId: 7 },
      { distance: 27, lesson_start: new Date("2026-02-14T11:00:00"), description: "Országúti előzés", studentId: 7, instructorId: 7 },

      { distance: 15, lesson_start: new Date("2026-02-12T09:00:00"), description: "Első városi vezetés", studentId: 8, instructorId: 1 },
      { distance: 18, lesson_start: new Date("2026-02-17T11:00:00"), description: "Sávtartás", studentId: 8, instructorId: 1 },
      { distance: 21, lesson_start: new Date("2026-02-22T13:00:00"), description: "Körforgalom", studentId: 8, instructorId: 1 },
      { distance: 17, lesson_start: new Date("2026-02-27T15:00:00"), description: "Parkolás", studentId: 8, instructorId: 1 },
      { distance: 23, lesson_start: new Date("2026-03-04T08:00:00"), description: "Városi vezetés", studentId: 8, instructorId: 1 },

      { distance: 16, lesson_start: new Date("2026-03-01T10:00:00"), description: "Első vezetés", studentId: 9, instructorId: 2 },
      { distance: 19, lesson_start: new Date("2026-03-06T12:00:00"), description: "Körforgalom", studentId: 9, instructorId: 2 },
      { distance: 22, lesson_start: new Date("2026-03-11T14:00:00"), description: "Országúti vezetés", studentId: 9, instructorId: 2 },
      { distance: 15, lesson_start: new Date("2026-03-16T09:00:00"), description: "Parkolás", studentId: 9, instructorId: 2 },

      { distance: 17, lesson_start: new Date("2026-03-05T08:30:00"), description: "Első városi óra", studentId: 10, instructorId: 3 },
      { distance: 20, lesson_start: new Date("2026-03-10T10:30:00"), description: "Sávváltás", studentId: 10, instructorId: 3 },
      { distance: 24, lesson_start: new Date("2026-03-15T12:30:00"), description: "Országút", studentId: 10, instructorId: 3 },
      { distance: 18, lesson_start: new Date("2026-03-20T14:30:00"), description: "Parkolás", studentId: 10, instructorId: 3 },

      { distance: 15, lesson_start: new Date("2026-03-12T09:00:00"), description: "Első városi vezetés", studentId: 11, instructorId: 4 },
      { distance: 19, lesson_start: new Date("2026-03-18T11:00:00"), description: "Körforgalom", studentId: 11, instructorId: 4 },
      { distance: 21, lesson_start: new Date("2026-03-24T13:00:00"), description: "Városi csomópontok", studentId: 11, instructorId: 4 },

      { distance: 16, lesson_start: new Date("2026-03-15T10:00:00"), description: "Első vezetés", studentId: 12, instructorId: 5 },
      { distance: 20, lesson_start: new Date("2026-03-22T12:00:00"), description: "Parkolási gyakorlat", studentId: 12, instructorId: 5 },
      { distance: 23, lesson_start: new Date("2026-03-29T14:00:00"), description: "Országúti vezetés", studentId: 12, instructorId: 5 },

      // 13..28. tanuló (kevesebb–közepes óraszám: 2–4 óra)
      { distance: 15, lesson_start: new Date("2026-04-01T09:00:00"), description: "Első városi vezetés", studentId: 13, instructorId: 6 },
      { distance: 18, lesson_start: new Date("2026-04-06T11:00:00"), description: "Sávtartás és kanyarodás", studentId: 13, instructorId: 6 },
      { distance: 20, lesson_start: new Date("2026-04-11T13:00:00"), description: "Körforgalmak", studentId: 13, instructorId: 6 },

      { distance: 16, lesson_start: new Date("2026-04-03T10:00:00"), description: "Első városi óra", studentId: 14, instructorId: 7 },
      { distance: 19, lesson_start: new Date("2026-04-08T12:00:00"), description: "Parkolás alapjai", studentId: 14, instructorId: 7 },
      { distance: 22, lesson_start: new Date("2026-04-13T14:00:00"), description: "Városi vezetés", studentId: 14, instructorId: 7 },

      { distance: 14, lesson_start: new Date("2026-04-05T08:00:00"), description: "Első városi vezetés", studentId: 15, instructorId: 1 },
      { distance: 17, lesson_start: new Date("2026-04-10T10:00:00"), description: "Sávváltás", studentId: 15, instructorId: 1 },

      { distance: 15, lesson_start: new Date("2026-04-07T09:30:00"), description: "Első városi óra", studentId: 16, instructorId: 2 },
      { distance: 18, lesson_start: new Date("2026-04-12T11:30:00"), description: "Körforgalom", studentId: 16, instructorId: 2 },
      { distance: 21, lesson_start: new Date("2026-04-17T13:30:00"), description: "Parkolás", studentId: 16, instructorId: 2 },

      { distance: 16, lesson_start: new Date("2026-04-09T10:00:00"), description: "Első városi vezetés", studentId: 17, instructorId: 3 },
      { distance: 19, lesson_start: new Date("2026-04-15T12:00:00"), description: "Városi csomópontok", studentId: 17, instructorId: 3 },

      { distance: 15, lesson_start: new Date("2026-04-11T08:30:00"), description: "Első városi óra", studentId: 18, instructorId: 4 },
      { distance: 20, lesson_start: new Date("2026-04-18T10:30:00"), description: "Sávtartás", studentId: 18, instructorId: 4 },
      { distance: 23, lesson_start: new Date("2026-04-25T12:30:00"), description: "Országúti alapok", studentId: 18, instructorId: 4 },

      { distance: 14, lesson_start: new Date("2026-04-14T09:00:00"), description: "Első városi vezetés", studentId: 19, instructorId: 5 },
      { distance: 17, lesson_start: new Date("2026-04-21T11:00:00"), description: "Parkolási gyakorlat", studentId: 19, instructorId: 5 },

      { distance: 16, lesson_start: new Date("2026-04-16T10:00:00"), description: "Első városi óra", studentId: 20, instructorId: 6 },
      { distance: 19, lesson_start: new Date("2026-04-23T12:00:00"), description: "Körforgalom", studentId: 20, instructorId: 6 },

      { distance: 15, lesson_start: new Date("2026-04-19T08:00:00"), description: "Első városi vezetés", studentId: 21, instructorId: 7 },
      { distance: 18, lesson_start: new Date("2026-04-26T10:00:00"), description: "Városi vezetés", studentId: 21, instructorId: 7 },
      { distance: 22, lesson_start: new Date("2026-05-03T12:00:00"), description: "Országúti vezetés", studentId: 21, instructorId: 7 },

      { distance: 14, lesson_start: new Date("2026-04-22T09:30:00"), description: "Első városi óra", studentId: 22, instructorId: 1 },
      { distance: 17, lesson_start: new Date("2026-04-29T11:30:00"), description: "Sávváltás", studentId: 22, instructorId: 1 },

      { distance: 16, lesson_start: new Date("2026-04-24T10:00:00"), description: "Első városi vezetés", studentId: 23, instructorId: 2 },
      { distance: 20, lesson_start: new Date("2026-05-01T12:00:00"), description: "Parkolás", studentId: 23, instructorId: 2 },

      { distance: 15, lesson_start: new Date("2026-04-27T08:30:00"), description: "Első városi óra", studentId: 24, instructorId: 3 },
      { distance: 18, lesson_start: new Date("2026-05-04T10:30:00"), description: "Körforgalom", studentId: 24, instructorId: 3 },

      { distance: 14, lesson_start: new Date("2026-05-01T09:00:00"), description: "Első városi vezetés", studentId: 25, instructorId: 4 },
      { distance: 17, lesson_start: new Date("2026-05-08T11:00:00"), description: "Városi vezetés", studentId: 25, instructorId: 4 },

      { distance: 15, lesson_start: new Date("2026-05-03T10:00:00"), description: "Első városi óra", studentId: 26, instructorId: 5 },
      { distance: 19, lesson_start: new Date("2026-05-10T12:00:00"), description: "Parkolás", studentId: 26, instructorId: 5 },

      { distance: 16, lesson_start: new Date("2026-05-05T08:00:00"), description: "Első városi vezetés", studentId: 27, instructorId: 6 },
      { distance: 18, lesson_start: new Date("2026-05-12T10:00:00"), description: "Körforgalom", studentId: 27, instructorId: 6 },

      { distance: 14, lesson_start: new Date("2026-05-07T09:30:00"), description: "Első városi óra", studentId: 28, instructorId: 7 },
      { distance: 17, lesson_start: new Date("2026-05-14T11:30:00"), description: "Sávtartás", studentId: 28, instructorId: 7 },

      // 29..35. tanuló (most kezdők: 1–2 óra)
      { distance: 14, lesson_start: new Date("2026-05-15T09:00:00"), description: "Első városi vezetés", studentId: 29, instructorId: 1 },
      { distance: 16, lesson_start: new Date("2026-05-20T11:00:00"), description: "Alapvető manőverek", studentId: 29, instructorId: 1 },

      { distance: 13, lesson_start: new Date("2026-05-18T10:00:00"), description: "Első városi vezetés", studentId: 30, instructorId: 2 },

      { distance: 15, lesson_start: new Date("2026-05-19T08:30:00"), description: "Első városi vezetés", studentId: 31, instructorId: 3 },
      { distance: 17, lesson_start: new Date("2026-05-24T10:30:00"), description: "Sávtartás gyakorlás", studentId: 31, instructorId: 3 },

      { distance: 14, lesson_start: new Date("2026-05-21T12:00:00"), description: "Első városi vezetés", studentId: 32, instructorId: 4 },

      { distance: 15, lesson_start: new Date("2026-05-22T14:00:00"), description: "Első városi vezetés", studentId: 33, instructorId: 5 },
      { distance: 16, lesson_start: new Date("2026-05-27T14:00:00"), description: "Kezdő városi kör", studentId: 33, instructorId: 5 },

      { distance: 13, lesson_start: new Date("2026-05-25T09:00:00"), description: "Első városi vezetés", studentId: 34, instructorId: 6 },

      { distance: 15, lesson_start: new Date("2026-05-26T11:00:00"), description: "Első városi vezetés", studentId: 35, instructorId: 7 }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("lessons", null);
  }
};