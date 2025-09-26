import messiImage from './images/messi.jpg';
import ronaldoImage from './images/ronaldo.jpg';
import mbappeImage from './images/mbappe.jpg';
import vanDijkImage from './images/vandijk.jpg';
import deBruyneImage from './images/debruyne.jpg';
import haalandImage from './images/haaland.jpg';
const players = [
  {
    id: 1,
    name: "Lionel Messi",
    team: "Inter Miami CF",
    nationality: "Argentina",
    jerseyNumber: 10,
    age: 36,
    position: "Forward",
    skills: { speed: 85, shooting: 95, passing: 92, defense: 40 },
    price: 1000,
    imageUrl: messiImage
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal", 
    jerseyNumber: 7,
    age: 38,
    position: "Forward",
    skills: { speed: 82, shooting: 94, passing: 78, defense: 35 },
    price: 950,
    imageUrl: ronaldoImage 
  },
  {
    id: 3,
    name: "Kylian Mbappé",
    team: "Paris Saint-Germain",
    nationality: "France",
    jerseyNumber: 7,
    age: 24,
    position: "Forward",
    skills: { speed: 98, shooting: 88, passing: 80, defense: 38 },
    price: 1200,
    imageUrl: mbappeImage
  },
  {
    id: 4,
    name: "Virgil van Dijk",
    team: "Liverpool",
    nationality: "Netherlands",
    jerseyNumber: 4,
    age: 32,
    position: "Defender",
    skills: { speed: 68, shooting: 45, passing: 85, defense: 95 },
    price: 800,
    imageUrl: vanDijkImage
  },
  {
    id: 5,
    name: "Kevin De Bruyne",
    team: "Manchester City",
    nationality: "Belgium",
    jerseyNumber: 17,
    age: 32,
    position: "Midfielder",
    skills: { speed: 72, shooting: 86, passing: 95, defense: 68 },
    price: 900,
    imageUrl: deBruyneImage
  },
  {
    id: 6,
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norway",
    jerseyNumber: 9,
    age: 23,
    position: "Forward",
    skills: { speed: 89, shooting: 93, passing: 65, defense: 25 },
    price: 1100,
    imageUrl: haalandImage
  }
];

export default players;