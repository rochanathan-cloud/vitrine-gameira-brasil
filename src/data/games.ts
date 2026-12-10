// Fictional catalog. Swap getGames/getGameById for a database query later; the Game shape stays.
export type Platform = "PC" | "PS5" | "Xbox" | "Switch" | "Mobile";

export interface Game {
  id: string;
  name: string;
  genre: string;
  platforms: Platform[];
  price: number;
  rating: number;
  releaseDate: string;
  description: string;
  requirements: { minimum: string; recommended: string };
  cover: { emoji: string; from: string; to: string };
}

const req = (min: string, rec: string) => ({ minimum: min, recommended: rec });
const LOW = req("Intel i3, 8 GB RAM, GTX 1050", "Intel i5, 16 GB RAM, GTX 1660");
const MID = req("Intel i5, 8 GB RAM, GTX 1060", "Intel i7, 16 GB RAM, RTX 2070");
const HIGH = req("Intel i5, 16 GB RAM, RTX 2060", "Intel i7, 32 GB RAM, RTX 3080");

export const games: Game[] = [
  { id: "lenda-das-estrelas", name: "Lenda das Estrelas", genre: "Ação", platforms: ["PC", "PS5"], price: 249.9, rating: 4.8, releaseDate: "2026-11-20", description: "Pilote sua nave por galáxias hostis em combates frenéticos e descubra a origem de uma antiga civilização.", requirements: HIGH, cover: { emoji: "🚀", from: "oklch(0.35 0.2 285)", to: "oklch(0.6 0.25 340)" } },
  { id: "reino-de-cristal", name: "Reino de Cristal", genre: "RPG", platforms: ["PC", "Switch"], price: 199.9, rating: 4.9, releaseDate: "2026-06-02", description: "RPG épico de mundo aberto com magia, companheiros e escolhas que mudam o destino do reino.", requirements: MID, cover: { emoji: "🏰", from: "oklch(0.45 0.18 265)", to: "oklch(0.78 0.13 220)" } },
  { id: "turbo-asfalto", name: "Turbo Asfalto", genre: "Corrida", platforms: ["PS5", "Xbox"], price: 179.9, rating: 4.5, releaseDate: "2026-10-15", description: "Corridas de rua em alta velocidade com dezenas de carros personalizáveis.", requirements: MID, cover: { emoji: "🏎️", from: "oklch(0.5 0.22 25)", to: "oklch(0.82 0.17 80)" } },
  { id: "floresta-sombria", name: "Floresta Sombria", genre: "Terror", platforms: ["PC"], price: 89.9, rating: 4.3, releaseDate: "2025-10-31", description: "Sobreviva a noites assustadoras numa floresta cheia de segredos e criaturas.", requirements: LOW, cover: { emoji: "🌲", from: "oklch(0.2 0.04 160)", to: "oklch(0.55 0.12 155)" } },
  { id: "craque-fc-26", name: "Craque FC 26", genre: "Esporte", platforms: ["PC", "PS5", "Xbox"], price: 299.9, rating: 4.4, releaseDate: "2026-09-25", description: "O futebol mais realista, com campeonatos brasileiros e modo carreira completo.", requirements: MID, cover: { emoji: "⚽", from: "oklch(0.45 0.13 160)", to: "oklch(0.8 0.2 125)" } },
  { id: "quebra-cuca", name: "Quebra-Cuca", genre: "Puzzle", platforms: ["PC", "Switch", "Mobile"], price: 39.9, rating: 4.6, releaseDate: "2025-03-12", description: "Centenas de enigmas criativos para relaxar e desafiar a mente.", requirements: LOW, cover: { emoji: "🧩", from: "oklch(0.42 0.22 305)", to: "oklch(0.85 0.08 350)" } },
  { id: "dragoes-de-ferro", name: "Dragões de Ferro", genre: "RPG", platforms: ["PC", "PS5"], price: 279.9, rating: 4.7, releaseDate: "2026-12-01", description: "Domine dragões e conquiste reinos em batalhas de grande escala.", requirements: HIGH, cover: { emoji: "🐉", from: "oklch(0.32 0.14 20)", to: "oklch(0.68 0.2 45)" } },
  { id: "ninja-pixel", name: "Ninja Pixel", genre: "Ação", platforms: ["Switch", "PC"], price: 59.9, rating: 4.5, releaseDate: "2024-08-08", description: "Plataforma 2D desafiadora com visual retrô e trilha chiptune.", requirements: LOW, cover: { emoji: "🥷", from: "oklch(0.22 0.01 270)", to: "oklch(0.65 0.22 15)" } },
  { id: "fazendinha-feliz", name: "Fazendinha Feliz", genre: "Simulação", platforms: ["PC", "Switch", "Mobile"], price: 49.9, rating: 4.8, releaseDate: "2025-05-20", description: "Cultive, crie animais e faça amizade com os vizinhos da vila.", requirements: LOW, cover: { emoji: "🌻", from: "oklch(0.8 0.16 80)", to: "oklch(0.75 0.19 130)" } },
  { id: "cidade-neon", name: "Cidade Neon", genre: "Ação", platforms: ["PC", "PS5", "Xbox"], price: 229.9, rating: 4.2, releaseDate: "2026-11-05", description: "Mundo aberto cyberpunk com missões, hackers e perseguições pela cidade.", requirements: HIGH, cover: { emoji: "🌃", from: "oklch(0.18 0.1 295)", to: "oklch(0.7 0.18 305)" } },
  { id: "mansao-assombrada", name: "Mansão Assombrada", genre: "Terror", platforms: ["PS5", "Xbox"], price: 149.9, rating: 4.4, releaseDate: "2025-10-13", description: "Explore uma mansão vitoriana e descubra o que aconteceu com seus moradores.", requirements: MID, cover: { emoji: "👻", from: "oklch(0.3 0.03 270)", to: "oklch(0.65 0.03 260)" } },
  { id: "kart-maluco", name: "Kart Maluco", genre: "Corrida", platforms: ["Switch", "Mobile"], price: 129.9, rating: 4.7, releaseDate: "2026-07-18", description: "Corridas caóticas com itens, atalhos e diversão para a família toda.", requirements: LOW, cover: { emoji: "🏁", from: "oklch(0.68 0.22 350)", to: "oklch(0.72 0.15 225)" } },
  { id: "basquete-de-rua", name: "Basquete de Rua", genre: "Esporte", platforms: ["PC", "Mobile"], price: 69.9, rating: 4.1, releaseDate: "2025-01-30", description: "Partidas 3x3 nas quadras mais famosas do mundo.", requirements: LOW, cover: { emoji: "🏀", from: "oklch(0.65 0.16 40)", to: "oklch(0.38 0.05 210)" } },
  { id: "prefeito-total", name: "Prefeito Total", genre: "Simulação", platforms: ["PC"], price: 119.9, rating: 4.6, releaseDate: "2026-02-14", description: "Planeje, construa e administre a cidade dos seus sonhos.", requirements: MID, cover: { emoji: "🏙️", from: "oklch(0.5 0.15 245)", to: "oklch(0.87 0.08 210)" } },
  { id: "labirinto-lunar", name: "Labirinto Lunar", genre: "Puzzle", platforms: ["PC", "Switch"], price: 29.9, rating: 4.5, releaseDate: "2024-11-22", description: "Mude a gravidade e encontre a saída de labirintos na superfície da lua.", requirements: LOW, cover: { emoji: "🌙", from: "oklch(0.25 0.06 265)", to: "oklch(0.78 0.16 75)" } },
  { id: "guerreiros-do-sertao", name: "Guerreiros do Sertão", genre: "Ação", platforms: ["PC", "PS5"], price: 189.9, rating: 4.6, releaseDate: "2026-08-10", description: "Ação com inspiração no cangaço e no folclore nordestino.", requirements: MID, cover: { emoji: "🗡️", from: "oklch(0.5 0.08 55)", to: "oklch(0.82 0.06 75)" } },
];

export const genres = [...new Set(games.map((g) => g.genre))].sort();
export const platforms: Platform[] = ["PC", "PS5", "Xbox", "Switch", "Mobile"];
export const maxPrice = Math.ceil(Math.max(...games.map((g) => g.price)));

export const getGames = () => games;
export const getGameById = (id: string) => games.find((g) => g.id === id);

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
