// Full Talmud Bavli mesechta data — pure static reference, no schedule logic here
export const MESECHTOS = [
  { name: "Berachos",      hebrew: "ברכות",     sefaria: "Berakhot",      dafim: 64  },
  { name: "Shabbos",       hebrew: "שבת",       sefaria: "Shabbat",       dafim: 157 },
  { name: "Eruvin",        hebrew: "עירובין",   sefaria: "Eruvin",        dafim: 105 },
  { name: "Pesachim",      hebrew: "פסחים",     sefaria: "Pesachim",      dafim: 121 },
  { name: "Shekalim",      hebrew: "שקלים",     sefaria: "Shekalim",      dafim: 22  },
  { name: "Yoma",          hebrew: "יומא",      sefaria: "Yoma",          dafim: 88  },
  { name: "Sukkah",        hebrew: "סוכה",      sefaria: "Sukkah",        dafim: 56  },
  { name: "Beitzah",       hebrew: "ביצה",      sefaria: "Beitzah",       dafim: 40  },
  { name: "Rosh Hashanah", hebrew: "ראש השנה",  sefaria: "Rosh Hashanah", dafim: 35  },
  { name: "Taanis",        hebrew: "תענית",     sefaria: "Taanit",        dafim: 31  },
  { name: "Megillah",      hebrew: "מגילה",     sefaria: "Megillah",      dafim: 32  },
  { name: "Moed Katan",    hebrew: "מועד קטן",  sefaria: "Moed Katan",    dafim: 29  },
  { name: "Chagigah",      hebrew: "חגיגה",     sefaria: "Chagigah",      dafim: 27  },
  { name: "Yevamos",       hebrew: "יבמות",     sefaria: "Yevamot",       dafim: 122 },
  { name: "Kesubos",       hebrew: "כתובות",    sefaria: "Ketubot",       dafim: 112 },
  { name: "Nedarim",       hebrew: "נדרים",     sefaria: "Nedarim",       dafim: 91  },
  { name: "Nazir",         hebrew: "נזיר",      sefaria: "Nazir",         dafim: 66  },
  { name: "Sotah",         hebrew: "סוטה",      sefaria: "Sotah",         dafim: 49  },
  { name: "Gittin",        hebrew: "גיטין",     sefaria: "Gittin",        dafim: 90  },
  { name: "Kiddushin",     hebrew: "קידושין",   sefaria: "Kiddushin",     dafim: 82  },
  { name: "Bava Kamma",    hebrew: "בבא קמא",   sefaria: "Bava Kamma",    dafim: 119 },
  { name: "Bava Metzia",   hebrew: "בבא מציעא", sefaria: "Bava Metzia",   dafim: 119 },
  { name: "Bava Basra",    hebrew: "בבא בתרא",  sefaria: "Bava Batra",    dafim: 176 },
  { name: "Sanhedrin",     hebrew: "סנהדרין",   sefaria: "Sanhedrin",     dafim: 113 },
  { name: "Makkos",        hebrew: "מכות",      sefaria: "Makkot",        dafim: 24  },
  { name: "Shevuos",       hebrew: "שבועות",    sefaria: "Shevuot",       dafim: 49  },
  { name: "Avoda Zarah",   hebrew: "עבודה זרה", sefaria: "Avodah Zarah",  dafim: 76  },
  { name: "Horayos",       hebrew: "הוריות",    sefaria: "Horayot",       dafim: 14  },
  { name: "Zevachim",      hebrew: "זבחים",     sefaria: "Zevachim",      dafim: 120 },
  { name: "Menachos",      hebrew: "מנחות",     sefaria: "Menachot",      dafim: 110 },
  { name: "Chullin",       hebrew: "חולין",     sefaria: "Chullin",       dafim: 142 },
  { name: "Bechoros",      hebrew: "בכורות",    sefaria: "Bekhorot",      dafim: 61  },
  { name: "Erchin",        hebrew: "ערכין",     sefaria: "Arakhin",       dafim: 34  },
  { name: "Temurah",       hebrew: "תמורה",     sefaria: "Temurah",       dafim: 34  },
  { name: "Kereisos",      hebrew: "כריתות",    sefaria: "Keritot",       dafim: 28  },
  { name: "Meilah",        hebrew: "מעילה",     sefaria: "Meilah",        dafim: 22  },
  { name: "Niddah",        hebrew: "נדה",       sefaria: "Niddah",        dafim: 73  },
];

const HEBREW_NUMS = ["","א","ב","ג","ד","ה","ו","ז","ח","ט","י","יא","יב","יג","יד","טו","טז","יז","יח","יט","כ","כא","כב","כג","כד","כה","כו","כז","כח","כט","ל","לא","לב","לג","לד","לה","לו","לז","לח","לט","מ","מא","מב","מג","מד","מה","מו","מז","מח","מט","נ","נא","נב","נג","נד","נה","נו","נז","נח","נט","ס","סא","סב","סג","סד","סה","סו","סז","סח","סט","ע","עא","עב","עג","עד","עה","עו","עז","עח","עט","פ","פא","פב","פג","פד","פה","פו","פז","פח","פט","צ","צא","צב","צג","צד","צה","צו","צז","צח","צט","ק","קא","קב","קג","קד","קה","קו","קז","קח","קט","קי","קיא","קיב","קיג","קיד","קטו","קטז","קיז","קיח","קיט","קכ","קכא","קכב","קכג","קכד","קכה","קכו","קכז","קכח","קכט","קל","קלא","קלב","קלג","קלד","קלה","קלו","קלז","קלח","קלט","קמ","קמא","קמב","קמג","קמד","קמה","קמו","קמז","קמח","קמט","קנ","קנא","קנב","קנג","קנד","קנה","קנו","קנז","קנח","קנט","קס","קסא","קסב","קסג","קסד","קסה","קסו","קסז","קסח","קסט","קע","קעא","קעב","קעג","קעד","קעה","קעו"];

export function toHebrewDaf(daf, amud) {
  return HEBREW_NUMS[daf] + (amud === "a" ? "." : ":");
}

export function toSeferiaRef(sefaria, daf, amud) {
  return `${sefaria}.${daf}${amud}`;
}

export function getMesechta(name) {
  return MESECHTOS.find(m => m.name === name);
}
