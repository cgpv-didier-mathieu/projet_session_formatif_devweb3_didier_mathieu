import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

const prisma = new PrismaClient({ adapter });

// Les images des logos proviennent d'un repo github que j'avais fait en app mobile 1
// https://github.com/cgpv-didier-mathieu/assets-projet-final-appmobile
async function main() {
  const canadiens = await prisma.equipes.create({
    data: {
      nom: "Canadiens de Montréal",
      logoUrl:
        "https://github.com/cgpv-didier-mathieu/assets-projet-final-appmobile/blob/main/assets/images/NHL/Canadiens.png?raw=true",
    },
  });

  const mapleLeafs = await prisma.equipes.create({
    data: {
      nom: "Maple Leafs de Toronto",
      logoUrl:
        "https://github.com/cgpv-didier-mathieu/assets-projet-final-appmobile/blob/main/assets/images/NHL/MapleLeafs.png?raw=true",
    },
  });

  await prisma.joueurs.createMany({
    data: [
      {
        prenom: "Mike",
        nom: "Matheson",
        date_naissance: new Date("1994-02-27"),
        numero: 8,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Cole",
        nom: "Caufield",
        date_naissance: new Date("2001-01-02"),
        numero: 13,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Nick",
        nom: "Suzuki",
        date_naissance: new Date("1999-08-10"),
        numero: 14,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Alex",
        nom: "Newhook",
        date_naissance: new Date("2001-01-28"),
        numero: 15,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Josh",
        nom: "Anderson",
        date_naissance: new Date("1994-05-07"),
        numero: 17,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Juraj",
        nom: "Slafkovsky",
        date_naissance: new Date("2004-03-30"),
        numero: 20,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Kaiden",
        nom: "Guhle",
        date_naissance: new Date("2002-01-18"),
        numero: 21,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Phillip",
        nom: "Danault",
        date_naissance: new Date("1993-02-24"),
        numero: 24,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Jacob",
        nom: "Fowler",
        date_naissance: new Date("2004-11-24"),
        numero: 32,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Alexandre",
        nom: "Carrier",
        date_naissance: new Date("1996-10-08"),
        numero: 45,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Lane",
        nom: "Hutson",
        date_naissance: new Date("2004-02-14"),
        numero: 48,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Noah",
        nom: "Dobson",
        date_naissance: new Date("2000-01-07"),
        numero: 53,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Florian",
        nom: "Xhekaj",
        date_naissance: new Date("2004-06-27"),
        numero: 63,
        id_equipe: canadiens.id,
      },
      {
        prenom: "David",
        nom: "Reinbacher",
        date_naissance: new Date("2004-10-25"),
        numero: 64,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Arber",
        nom: "Xhekaj",
        date_naissance: new Date("2001-01-30"),
        numero: 72,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Jakub",
        nom: "Dobes",
        date_naissance: new Date("2001-05-27"),
        numero: 75,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Zachary",
        nom: "Bolduc",
        date_naissance: new Date("2003-02-24"),
        numero: 76,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Alexandre",
        nom: "Texier",
        date_naissance: new Date("1999-09-13"),
        numero: 85,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Dylan",
        nom: "Larkin",
        date_naissance: new Date("1996-07-30"),
        numero: 89,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Oliver",
        nom: "Kapanen",
        date_naissance: new Date("2003-07-29"),
        numero: 91,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Ivan",
        nom: "Demidov",
        date_naissance: new Date("2005-12-10"),
        numero: 93,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Owen",
        nom: "Beck",
        date_naissance: new Date("2004-02-03"),
        numero: 62,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Jake",
        nom: "Evans",
        date_naissance: new Date("1996-06-02"),
        numero: 71,
        id_equipe: canadiens.id,
      },
      {
        prenom: "Chris",
        nom: "Tanev",
        date_naissance: new Date("1989-12-20"),
        numero: 8,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Zack",
        nom: "MacEwen",
        date_naissance: new Date("1996-07-08"),
        numero: 19,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Nick",
        nom: "Paul",
        date_naissance: new Date("1995-03-20"),
        numero: 20,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Jake",
        nom: "McCabe",
        date_naissance: new Date("1993-10-12"),
        numero: 22,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Brandon",
        nom: "Duhaime",
        date_naissance: new Date("1997-05-22"),
        numero: 24,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Troy",
        nom: "Stecher",
        date_naissance: new Date("1994-04-07"),
        numero: 28,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Auston",
        nom: "Matthews",
        date_naissance: new Date("1997-09-17"),
        numero: 34,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Dakota",
        nom: "Mermis",
        date_naissance: new Date("1994-01-05"),
        numero: 36,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Anthony",
        nom: "Stolarz",
        date_naissance: new Date("1994-01-20"),
        numero: 41,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Darren",
        nom: "Raddysh",
        date_naissance: new Date("1996-02-28"),
        numero: 43,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Morgan",
        nom: "Rielly",
        date_naissance: new Date("1994-03-09"),
        numero: 44,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Easton",
        nom: "Cowan",
        date_naissance: new Date("2005-05-20"),
        numero: 53,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Sergei",
        nom: "Bobrovsky",
        date_naissance: new Date("1988-09-20"),
        numero: 72,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Teddy",
        nom: "Blueger",
        date_naissance: new Date("1994-08-15"),
        numero: 73,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Ryan",
        nom: "Tverberg",
        date_naissance: new Date("2002-01-30"),
        numero: 77,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Dakota",
        nom: "Joshua",
        date_naissance: new Date("1996-05-15"),
        numero: 81,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Cole",
        nom: "McWard",
        date_naissance: new Date("2001-06-09"),
        numero: 82,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "William",
        nom: "Nylander",
        date_naissance: new Date("1996-05-01"),
        numero: 88,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Brendan",
        nom: "Brisson",
        date_naissance: new Date("2001-10-22"),
        numero: 90,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "John",
        nom: "Tavares",
        date_naissance: new Date("1990-09-20"),
        numero: 91,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Gavin",
        nom: "McKenna",
        date_naissance: new Date("2007-12-20"),
        numero: 92,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Oliver",
        nom: "Ekman-Larsson",
        date_naissance: new Date("1991-07-17"),
        numero: 95,
        id_equipe: mapleLeafs.id,
      },
      {
        prenom: "Jack",
        nom: "Roslovic",
        date_naissance: new Date("1997-01-29"),
        numero: 96,
        id_equipe: mapleLeafs.id,
      },
    ],
  });

  console.log("Données de seed insérées avec succès!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
