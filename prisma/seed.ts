import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  await prisma.shelterStats.upsert({
    where: { id: 1 },
    update: {
      animalsRescued: 342,
      animalsAdopted: 289,
      activeDonors: 54,
      yearsActive: 8,
    },
    create: {
      animalsRescued: 342,
      animalsAdopted: 289,
      activeDonors: 54,
      yearsActive: 8,
    },
  });

  const getImage = (species: string) => {
    if (species === "dog") return "https://placedog.net/640/480?id=" + Math.round(Math.random() * 1000);
    if (species === "cat") return "https://placekitten.com/640/480";
    return "https://loremflickr.com/640/480/rabbit";
  };

  await prisma.adoption.deleteMany();
  await prisma.donation.deleteMany();
  await prisma.animal.deleteMany();

  const animals = [
    { name: "Luna", species: "dog", breed: "Labrador", age: 18, gender: "female", description: "Dulce y juguetona, necesita espacio para correr.", status: "available" },
    { name: "Sombra", species: "dog", breed: "Golden Retriever", age: 36, gender: "male", description: "Calmado y obediente, perfecto para familia.", status: "available" },
    { name: "Rocky", species: "dog", breed: "Bulldog", age: 24, gender: "male", description: "Chico valiente con mucha energía.", status: "reserved" },
    { name: "Nina", species: "dog", breed: "Beagle", age: 60, gender: "female", description: "Hermosa y gentil, le encanta dormir al sol.", status: "adopted" },
    { name: "Mila", species: "cat", breed: "Siames", age: 20, gender: "female", description: "Cariñosa y tranquila, le encanta acurrucarse.", status: "available" },
    { name: "Simba", species: "cat", breed: "Maine Coon", age: 15, gender: "male", description: "Gran personalidad, juguetea a todas horas.", status: "available" },
    { name: "Loki", species: "cat", breed: "British Shorthair", age: 45, gender: "male", description: "Relajado y amistoso, muy independiente.", status: "adopted" },
    { name: "Bambú", species: "other", breed: "Conejo", age: 14, gender: "female", description: "Mimoso y curioso, ideal para hogar tranquilo.", status: "available" },
  ];

  for (const animal of animals) {
    await prisma.animal.create({
      data: {
        ...animal,
        imageUrl: getImage(animal.species),
        breed: animal.breed,
        description: animal.description,
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
