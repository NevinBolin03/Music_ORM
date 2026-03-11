const { sequelize, Track } = require("./setup");

const tracks = [
  {
    songTitle: "Blinding Lights",
    artistName: "The Weeknd",
    albumName: "After Hours",
    genre: "Pop",
    duration: 200,
    releaseYear: 2019
  },
  {
    songTitle: "Lose Yourself",
    artistName: "Eminem",
    albumName: "8 Mile",
    genre: "Hip-Hop",
    duration: 326,
    releaseYear: 2002
  },
  {
    songTitle: "Bohemian Rhapsody",
    artistName: "Queen",
    albumName: "A Night at the Opera",
    genre: "Rock",
    duration: 354,
    releaseYear: 1975
  }
];

async function seedDatabase() {
  try {
    await Track.bulkCreate(tracks);
    console.log("Tracks inserted successfully.");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await sequelize.close();
    console.log("Database connection closed.");
  }
}

seedDatabase();