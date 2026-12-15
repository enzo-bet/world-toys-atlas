// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  toy: { n: "Toys", count: 134, min: 10, person: 0, f: ["Made by", "Invented by"] },
  toyline: { n: "Toy lines and brands", count: 75, min: 4, person: 0, f: ["Maker", "Inventor"] },
  doll: { n: "Dolls, action figures and plush", count: 91, min: 4, person: 0, f: ["Maker", "Inventor"] },
  building: { n: "Building and construction toys", count: 57, min: 3, person: 0, f: ["Maker", "Inventor"] },
  board: { n: "Board games and chess variants", count: 301, min: 6, person: 0, f: ["Designer", "Publisher"] },
  puzzle: { n: "Puzzles", count: 139, min: 5, person: 0, f: ["Invented by"] },
  trad: { n: "Traditional, children's and dice games", count: 89, min: 8, person: 0, f: ["Played with"] },
  maker: { n: "Toy makers", count: 25, min: 6, person: 0, f: ["Founded by", "Headquarters"] },
  museum: { n: "Toy museums", count: 82, min: 2, person: 0, f: ["Located in"] }
};
